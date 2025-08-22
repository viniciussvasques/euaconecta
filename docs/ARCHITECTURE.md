# Arquitetura – EUA Conecta

## Visão geral
- Frontend: Next.js (App Router) em `apps/web`.
- Agendamentos/checkout: Cal.com (self-host) com Stripe/PayPal.
- Backend de dados: Supabase (Auth, Postgres, Storage) – foco em leads/contatos, espelho de reservas e pagamentos via webhooks.
- E-mail: SMTP provider (SendGrid/Mailgun/Postmark). Cal.com também envia confirmações/lembranças.

## Integração de alto nível
- Usuário compra/agenda dentro do Cal.com (embed ou página standalone).
- Cal.com confirma pagamento → emite eventos (webhook) → endpoint Next.js atualiza Supabase (`customers`, `bookings`, `payments`).
- Área pública (site) consome dados estáticos/dinâmicos (ex.: depoimentos, formulários de contato → Supabase).
- Área admin do Cal.com gerencia disponibilidade, membros, tipos de evento e integrações.

## Principais entidades no Supabase
- `contacts`: leads do formulário de contato do site.
- `customers`: clientes que compraram/agendaram (espelhados do Cal.com quando possível).
- `bookings`: reservas confirmadas (id do evento Cal.com, horário, status, participante).
- `payments`: transações confirmadas (id Stripe/PayPal, valor, moeda, status, bookingId).
- `activity_log`: eventos e erros de integrações (auditoria).

Observação: Cal.com continua sendo a fonte da verdade para disponibilidade e agendamentos. O Supabase guarda um espelho operacional para relatórios/integrações internas.

## Webhooks Cal.com → Next.js → Supabase
Endpoint sugerido: `apps/web/app/api/webhooks/calcom/route.ts` (POST)
Eventos relevantes (nomes podem variar por versão do Cal.com; validar na doc):
- booking.created
- booking.rescheduled
- booking.canceled
- payment.succeeded / payment.failed

Fluxo de tratamento:
1. Validar assinatura/segredo do webhook.
2. Persistir evento cru em `activity_log`.
3. Upsert de `customers`, `bookings`, `payments` conforme o tipo de evento.
4. Retornar 200 rapidamente (com retry idempotente).

## Variáveis de ambiente (Cal.com – guia inicial)
- `DATABASE_URL` (Postgres do Cal.com)
- `REDIS_URL`
- `NEXT_PUBLIC_WEBAPP_URL` (ex.: https://agenda.euaconecta.com)
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `ENCRYPTION_KEY` (32 chars)
- `SMTP_*` (host, user, pass, from)
- `STRIPE_*` e/ou `PAYPAL_*` (conforme integrações)

Recomenda-se conferir a documentação oficial do Cal.com OSS para lista atualizada e obrigatoriedade por versão.

## Infra
- Docker Compose para Cal.com + Postgres + Redis (`infra/docker-compose.cal.yml`).
- Next.js e Supabase podem rodar em hosts/containers separados.
- Reverse proxy (Nginx/Caddy) com TLS (Let's Encrypt) para domínio do Cal.com e do site.

## Segurança
- Segredos em `.env` fora do controle de versão.
- Validação de assinatura de webhooks.
- Rate limit e logs nos endpoints públicos.
- Header de segurança no reverse proxy.

## Observabilidade
- Logs centralizados (stdout + volume) e alertas básicos.
- Monitoramento uptime para domínios do site e agenda.

