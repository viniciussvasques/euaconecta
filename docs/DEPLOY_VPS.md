# Runbook de Deploy – VPS (Ubuntu 22.04+)

Este guia publica o site (Next.js) e o agendador (Cal.com) no seu VPS com Nginx + TLS.

## 0) Domínios e DNS
- Site: www.seu-dominio.com → IP do VPS (A record)
- Agenda: agenda.seu-dominio.com → IP do VPS (A record)

## 1) Acesso e pacotes
```bash
ssh ubuntu@SEU_IP
sudo apt update && sudo apt -y upgrade
sudo apt -y install git curl ufw nginx python3-certbot-nginx
```

## 2) Node.js + PM2 (para o site)
```bash
# Node 18 ou 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt -y install nodejs build-essential
sudo npm i -g pm2@latest
```

## 3) Clonar projeto e build do site
```bash
cd /opt
sudo git clone https://github.com/SUA_ORG/SEU_REPO.git euaconecta
sudo chown -R $USER:$USER euaconecta
cd euaconecta/apps/web
cp .env.example .env
# Preencha .env (ver seção Variáveis)

npm ci
npm run build
# start em 3001
pm2 start npm --name euaconecta-web -- run start -- -p 3001
pm2 save
pm2 status
```

## 4) Docker para Cal.com
```bash
# Docker + Compose
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
newgrp docker

cd /opt/euaconecta/infra
# Ajuste docker-compose.cal.yml com variáveis reais (ou use .env do compose)
docker compose -f docker-compose.cal.yml up -d

# Verificar
docker ps
```

## 5) Nginx (reverse proxy) + TLS
Crie 2 server blocks: site (porta 3001) e agenda (Cal 3000 do compose).

```nginx
# /etc/nginx/sites-available/euaconecta-site
server {
    listen 80;
    server_name www.seu-dominio.com;

    location / {
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://127.0.0.1:3001;
    }
}
```

```nginx
# /etc/nginx/sites-available/euaconecta-agenda
server {
    listen 80;
    server_name agenda.seu-dominio.com;

    location / {
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://127.0.0.1:3000;
    }
}
```

Ativar e testar:
```bash
sudo ln -s /etc/nginx/sites-available/euaconecta-site /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/euaconecta-agenda /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

TLS (Let’s Encrypt):
```bash
sudo certbot --nginx -d www.seu-dominio.com -d agenda.seu-dominio.com --redirect -m seu-email@dominio.com --agree-tos -n
```

## 6) Variáveis de ambiente
- apps/web/.env (site):
```
NEXT_PUBLIC_SITE_URL=https://www.seu-dominio.com
NEXT_DEV_ALLOWED_ORIGIN=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_HOTJAR_ID=
NEXT_PUBLIC_HOTJAR_SV=6
NEXT_PUBLIC_SENTRY_DSN=

SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=

CALCOM_WEBHOOK_SECRET=
NEXT_PUBLIC_CALCOM_EVENT_URL=https://agenda.seu-dominio.com/SEU_USUARIO/diagnostico
```

- Cal.com (compose): editar `infra/docker-compose.cal.yml` (ou arquivo `.env` do compose) com:
```
DATABASE_URL=postgres://cal:cal_password@db:5432/cal
REDIS_URL=redis://redis:6379
NEXT_PUBLIC_WEBAPP_URL=https://agenda.seu-dominio.com
NEXTAUTH_URL=https://agenda.seu-dominio.com
NEXTAUTH_SECRET=********
ENCRYPTION_KEY=32charssecreto***************
SMTP_*= (mesmo do site ou serviço dedicado)
STRIPE_* / PAYPAL_* (produçao)
```

Reinício após alterações:
```bash
# site
pm2 restart euaconecta-web
# cal
docker compose -f /opt/euaconecta/infra/docker-compose.cal.yml up -d
```

## 7) Webhook Cal.com → Site
- Configure no painel do Cal.com: Webhook URL = `https://www.seu-dominio.com/api/webhooks/calcom`
- Defina `CALCOM_WEBHOOK_SECRET` no site e no Cal.com
- Teste: criar agendamento teste (modo sandbox), verificar `activity_log`, `bookings`, `payments` no Supabase.

## 8) Supabase – aplicar schema
No seu Postgres/Supabase:
```bash
# Com psql já apontando para o seu banco
psql -h HOST -U USER -d DB -f /opt/euaconecta/supabase/schema.sql
```

## 9) Logs e serviços
```bash
pm2 logs euaconecta-web --lines 200
journalctl -u nginx -f
cd /opt/euaconecta/infra && docker compose logs -f
```

## 10) Backups e rotinas
- Backup do Postgres Cal.com (volume) + Supabase (fora do escopo local).
- PM2 resurrect ativado (`pm2 save`), Nginx com auto-start (systemd).

## 11) Atualizações (CI manual)
```bash
cd /opt/euaconecta
git pull
cd apps/web
npm ci
npm run build
pm2 restart euaconecta-web
```

## 12) Checklist final
- [ ] DNS ok e certificados TLS válidos
- [ ] Site responde em https://www.seu-dominio.com
- [ ] Agenda responde em https://agenda.seu-dominio.com
- [ ] Cal.com com event type + pagamento obrigatório
- [ ] Webhook recebendo e persistindo dados
- [ ] Formulários salvando no Supabase e e-mails OK
- [ ] Analytics (GA4/Hotjar/Sentry) recebendo eventos
