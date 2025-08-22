# Checklists – Entregas e Revisões

## Fase 1 – Infra (Cal.com)
- [ ] Docker Compose do Cal.com rodando (Postgres + Redis)
- [ ] Domínio `agenda.*` com TLS
- [ ] Admin criado e login OK
- [ ] Event type 60min com pagamento obrigatório
- [ ] Integração Stripe/PayPal testada (sandbox)
- [ ] Webhook configurado para o site

## Fase 2 – Site Institucional (Next.js)
- [ ] Home com herói, serviços, diferenciais, depoimentos, CTA final
- [ ] Pacotes com entrevista de diagnóstico + botão de agendar/pagar (embed Cal.com)
- [ ] Sobre Nós com missão e fundadores
- [ ] Contato com validação, gravação no Supabase e e-mail para admin
- [ ] SEO básico por página (title/description, OG tags)
- [ ] Acessibilidade (aria, teclado, contraste)
- [ ] Lighthouse > 90 (mobile/desktop)

## Fase 3 – Integrações (Webhooks + Supabase)
- [ ] Tabelas no Supabase criadas
- [ ] Endpoint `/api/webhooks/calcom` validando assinatura
- [ ] Upsert consistente de `customers`, `bookings`, `payments`
- [ ] Logs em `activity_log`
- [ ] Teste ponta a ponta: compra → agendamento → webhook → dados no Supabase

## Fase 4 – Operação e Observabilidade
- [ ] Logs centralizados e backups do Postgres
- [ ] Monitoramento de uptime
- [ ] Documentação atualizada

## Revisão por entrega (sempre)
- [ ] Código segue padrões (TypeScript, ESLint/Prettier)
- [ ] Segurança (env, headers, validações)
- [ ] Performance e acessibilidade
- [ ] Testes mínimos e manuais de fluxo crítico

