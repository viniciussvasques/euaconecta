# EUA Conecta – Plataforma (Cal.com + Next.js + Supabase)

Projeto estruturado para lançar rapidamente um site institucional moderno, com agendamento e pagamento integrados via Cal.com, e dados de contato/CRM leve no Supabase (open-source) – com deploy em VPS.

## Componentes
- Site institucional: Next.js (App Router), UI moderna e acessível.
- Agendamentos e pagamentos: Cal.com (self-host) com Stripe/PayPal.
- Backend de dados/CRM leve: Supabase (OSS) para formulários, leads, logs.
- E-mail transacional: SMTP (por ex. SendGrid/Mailgun/Postmark).

## Fluxo principal (Entrevista de Diagnóstico)
1. Usuário acessa `/pacotes` e clica em "Agendar e pagar agora".
2. Embed/redirect do Cal.com para o Event Type (60 min) com pagamento obrigatório.
3. Após checkout, a reserva é confirmada; Cal.com dispara webhook.
4. Webhook salva/atualiza `customers`, `bookings`, `payments` no Supabase.
5. E-mails de confirmação/lembranças são enviados via Cal.com e SMTP.

## Estrutura planejada do repositório
```
/
├─ apps/
│  └─ web/                   # Next.js (site institucional)
├─ docs/
│  ├─ ARCHITECTURE.md        # Arquitetura e integrações
│  ├─ TECH_SPEC.md           # Especificação funcional por páginas/módulos
│  ├─ SETUP.md               # Guia de setup local/produção (VPS)
│  └─ CHECKLIST.md           # Checklists de entrega e revisão contínua
├─ infra/
│  └─ docker-compose.cal.yml # Compose Cal.com (Postgres+Redis)
└─ README.md
```

## Prazos estimados (rápido e seguro)
- Infra (Cal.com self-host + SMTP + Stripe): 0.5–1 dia
- Site institucional (Home, Pacotes, Sobre, Contato): 1–2 dias
- Integração webhook Cal → Supabase (deploy): 0.5–1 dia
- Ajustes finais, testes, SEO básico: 0.5 dia

## Como começar
1) Leia `docs/SETUP.md` para subir Cal.com e preparar o ambiente.
2) Leia `docs/ARCHITECTURE.md` para entender integrações e env vars.
3) Siga `docs/CHECKLIST.md` (entregas por fase e revisões obrigatórias).

## Decisões
- Cal.com é a fonte da verdade de horários/pagamentos; Supabase armazena espelhos operacionais e dados do site (contatos, métricas internas).
- Evitamos construir agendamento do zero para ganhar velocidade e confiabilidade.

## Licenças
- Cal.com OSS (self-hosted). Verificar termos de uso/plugins comerciais.
- Next.js (MIT), Supabase (Apache 2.0), libs auxiliares conforme documentação.

## Próximos passos
- Completar variáveis do `infra/docker-compose.cal.yml` conforme `docs/SETUP.md`.
- Inicializar `apps/web` (Next.js) e criar páginas conforme `docs/TECH_SPEC.md`.
- Implementar endpoint de webhook (API route) para eventos do Cal.com.

