# Setup – VPS (Cal.com + Next.js + Supabase)

Este guia cobre a subida do Cal.com self-host e integrações mínimas. O Next.js e o Supabase serão configurados em seguida.

## Pré-requisitos
- VPS com Docker e Docker Compose
- Domínios/subdomínios: `agenda.seudominio.com` (Cal.com) e `www.seudominio.com` (site)
- SMTP (SendGrid/Mailgun/Postmark) – host, user, pass, from
- Stripe e/ou PayPal credenciais de teste/produção
- Conta Google/Zoom para integração de videochamada (opcional)

## Subir Cal.com (Docker Compose)
1. Copie `infra/docker-compose.cal.yml` e crie seu `.env` com as variáveis:
   - `DATABASE_URL`, `REDIS_URL`, `NEXTAUTH_SECRET`, `ENCRYPTION_KEY`
   - `NEXT_PUBLIC_WEBAPP_URL`, `NEXTAUTH_URL`
   - `SMTP_*`, `STRIPE_*`/`PAYPAL_*` conforme necessário
2. Suba o stack:
   - Windows PowerShell: `docker compose -f infra/docker-compose.cal.yml up -d`
   - Linux/macOS: `docker compose -f infra/docker-compose.cal.yml up -d`
3. Acesse `https://agenda.seudominio.com` e finalize o onboarding/admin.

## Configurar Event Type (Entrevista de Diagnóstico)
- Duração: 60 min
- Preço: US$ 50 (exemplo)
- Pagamento: obrigatório (Stripe/PayPal)
- Integrações: Google Calendar/Zoom/Meet se desejar link automático
- Notificações: habilitar confirmações e lembretes por e-mail

## Webhooks Cal.com → Site
- Crie um endpoint no Next.js: `/api/webhooks/calcom`
- Configure no painel do Cal.com o Webhook URL (produção): `https://www.seudominio.com/api/webhooks/calcom`
- Guarde o segredo/assinatura do webhook em variável de ambiente do site

## Supabase (OSS)
- Provisione um projeto Supabase (self-host ou cloud)
- Crie as tabelas: `contacts`, `customers`, `bookings`, `payments`, `activity_log`
- Configure `anon`/`service` keys em variáveis do Next.js

## Next.js (a ser criado em `apps/web`)
- Inicialize com TypeScript, Tailwind e ESLint
- Páginas: Home, Pacotes, Sobre, Contato
- Formulário de contato grava em `contacts` (Supabase) e envia e-mail (SMTP)
- Rota `/api/webhooks/calcom` valida assinatura e persiste dados

## Proxy reverso e TLS
- Use Nginx/Caddy com Let's Encrypt para `agenda.seudominio.com` e `www.seudominio.com`
- Redirecionar HTTP → HTTPS, aplicar headers de segurança

## Observações
- Nomes de envs do Cal.com podem variar entre versões: valide com a doc oficial.
- Mantenha segredos fora do Git (use `.env` e secret managers quando possível).

