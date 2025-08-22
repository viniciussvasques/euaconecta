# Especificação Técnica – EUA Conecta

Este documento traduz o escopo funcional em entregas técnicas (Next.js + Cal.com + Supabase).

## Site Institucional (público)

### Home (`/`)
- Seção Herói: H1, subtítulo, CTA "Conheça Nossos Pacotes" → `/pacotes`.
- Serviços (cards): Básico, Intermediário, Premium, VIP com "Saiba mais".
- Diferenciais (cards): Atendimento Humanizado, Equipe Bilíngue, Preços Competitivos, Experiência Real.
- Depoimentos (carrossel): foto, nome, texto, estrelas.
- CTA final: "Agendar Minha Entrevista Agora" → `/pacotes` (ancora).

### Pacotes (`/pacotes`)
- Seção 1 – Entrevista de Diagnóstico (60min, ex.: US$ 50): botão "Agendar e Pagar Agora".
  - Ação: embed Cal.com (event type) com cobrança obrigatória.
- Seção 2 – Tabela comparativa (4 colunas): nome, preço médio, ideal para, lista de inclusões, CTA "Quero Saber Mais" (form de interesse).

### Sobre Nós (`/sobre-nos`)
- Missão (texto institucional).
- Fundadores (cards com foto, nome, função, descrição): Vinicius, Esposa, Beatriz.

### Contato (`/contato`)
- Formulário: nome, e-mail, telefone/WhatsApp, assunto (select), mensagem.
- Ao enviar: validação + salvar `contacts` (Supabase) + e-mail para admin + toast de sucesso.
- Coluna lateral: e-mail, WhatsApp, redes sociais.

## Portal do Cliente (pós-compra)
- Rota de agendamento: tratada no Cal.com via event type (com fuso do cliente).
- Após confirmação do pagamento/reserva, Cal.com envia e-mails e webhook para o site.

## Painel Administrativo
- O painel operacional de agenda é o do Cal.com (disponibilidade, bloqueios, membros, tipos de evento).
- Opcional: páginas internas do site para relatórios simples lendo o espelho do Supabase (roadmap).

## Estrutura do Frontend (Next.js App Router)
- `apps/web/app/(public)/page.tsx` – Home
- `apps/web/app/(public)/pacotes/page.tsx`
- `apps/web/app/(public)/sobre-nos/page.tsx`
- `apps/web/app/(public)/contato/page.tsx`
- `apps/web/app/api/webhooks/calcom/route.ts` – Webhook handler
- `apps/web/components/ui/*` – Design system (Button, Card, Input, etc.)
- `apps/web/lib/*` – utils (zod schemas, fetchers), constants, types

Tecnologias recomendadas:
- UI: Tailwind CSS + Radix UI + lucide-react.
- Forms: React Hook Form + Zod.
- HTTP/queries: fetch + TanStack Query (onde fizer sentido).
- i18n: next-intl (roadmap) com en-US/pt-BR.

## Schemas (Supabase)
- `contacts` { id, created_at, name, email, phone, subject, message, utm_source, utm_medium }
- `customers` { id, created_at, email, name, external_id (cal/stripe), phone }
- `bookings` { id, created_at, cal_booking_id, customer_id, start_at, end_at, status, timezone }
- `payments` { id, created_at, provider, provider_payment_id, amount_cents, currency, status, booking_id }
- `activity_log` { id, created_at, source, event_type, payload_json }

Observação: tipar via TypeScript (types/DB gerados pelo Supabase ou d.ts manual inicial).

## Webhooks – Contratos (sujeito a validação com a versão do Cal.com)
- `booking.created`: dados de reserva, participante, horários, timezone.
- `booking.canceled` | `booking.rescheduled`.
- `payment.succeeded` | `payment.failed`: id da transação, bookingId, valor.

Handler deve validar assinatura, persistir `activity_log`, e fazer upsert consistente (idempotência por `cal_booking_id`/`provider_payment_id`).

## SEO e Performance
- Metadados por página (title/description, og:tags).
- Imagens otimizadas e LCP priorizado na Home.
- Lighthouse > 90 (Desktop/Mobile) e Core Web Vitals em foco.

## Acessibilidade
- Navegação por teclado, aria-attributes, contrastes adequados.

## Qualidade
- ESLint + Prettier + TypeScript strict.
- Testes: unit (Jest/RTL) e básicos de integração de formulários.

