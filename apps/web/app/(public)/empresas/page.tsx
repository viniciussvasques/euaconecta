import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { CompanyLeadForm } from '@/components/forms/CompanyLeadForm';

export const metadata: Metadata = {
  title: 'Empresas – EUA Conecta',
  description: 'Consultoria completa para abertura, operação e crescimento de empresas nos EUA.',
};

export default function EmpresasPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -left-24 h-72 w-72 rounded-full bg-indigo-200 opacity-50 blur-3xl" />
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Conecta Empresas: do planejamento à execução</h1>
            <p className="mt-4 text-slate-700">Abertura, estruturação, operação e crescimento: uma consultoria ponta a ponta para quem quer entrar ou expandir nos EUA com segurança e eficiência.</p>
            <div className="mt-6 flex gap-3">
              <a href="/contato?assunto=empresas"><Button size="lg">Falar com Especialista</Button></a>
              <a href="/contato"><Button size="lg" variant="secondary">Tirar Dúvidas</Button></a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <p className="text-center text-sm text-slate-500 mb-6">Parcerias que aceleram resultados</p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center opacity-80">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-10 bg-slate-100 rounded" aria-label="Logo parceiro" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Prospecção e Estratégia</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {t:'Pesquisa de Mercado', d:'Tamanho de mercado, concorrência, pricing e canais.'},
            {t:'Tese e Modelo', d:'Definição de proposta de valor e modelo operacional.'},
            {t:'Plano Go-to-Market', d:'Posicionamento, ICP, roteiro de canais e metas.'},
          ].map((i) => (
            <div key={i.t} className="rounded-xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold text-slate-900">{i.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{i.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Operações e Logística</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {t:'Sourcing e Fornecedores', d:'Seleção, homologação e negociação.'},
            {t:'Logística e Armazenagem', d:'Importação, 3PL, fulfillment e last mile.'},
            {t:'Infra Estrutural', d:'Endereço, mailbox, seguros, infraestrutura física.'},
          ].map((i) => (
            <div key={i.t} className="rounded-xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold text-slate-900">{i.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{i.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Vendas e Canais</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {t:'E-commerce e Marketplaces', d:'Shopify, Amazon/Walmart, CRM e automação.'},
            {t:'B2B e Parcerias', d:'Canais, distribuidores, alianças estratégicas.'},
            {t:'Mkt de Performance', d:'Mídia paga, SEO, conteúdo e analytics.'},
          ].map((i) => (
            <div key={i.t} className="rounded-xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold text-slate-900">{i.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{i.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Compliance, Financeiro e Backoffice</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {t:'Abertura e Licenças', d:'LLC/Corp, EIN, licenças e autorizações.'},
            {t:'Contábil e Fiscal', d:'Parcerias com contadores e rotinas fiscais.'},
            {t:'Bancos e Meios de Pagamento', d:'Conta PJ, gateways e reconciliação.'},
          ].map((i) => (
            <div key={i.t} className="rounded-xl border p-6 bg-white shadow-sm">
              <h3 className="font-semibold text-slate-900">{i.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{i.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Setores Atendidos</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Varejo', 'Serviços', 'Indústria Leve', 'Alimentos e Bebidas', 'Tecnologia', 'Importação/Exportação'].map((s) => (
            <div key={s} className="rounded-xl border p-6 bg-white shadow-sm text-center">
              <div className="font-semibold text-slate-900">{s}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold">Pronto para acelerar seus resultados nos EUA?</h2>
        <p className="mt-3 text-slate-600">Vamos desenhar um plano sob medida para o seu negócio.</p>
        <div className="mt-6">
          <a href="/contato?assunto=empresas"><Button size="lg">Falar com Especialista</Button></a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Qualifique seu projeto</h2>
        <div className="max-w-3xl mx-auto">
          <CompanyLeadForm />
        </div>
      </section>
    </main>
  );
}
