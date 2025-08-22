import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Testimonials } from '@/components/Testimonials';
import { ServicesGrid, DifferentialsGrid } from '@/components/FeatureGrid';
import { Button } from '@/components/ui/Button';
import { Briefcase, Building2, User, Rocket, Globe2, FileCheck } from 'lucide-react';
import { TrustLogos } from '@/components/TrustLogos';
import { FAQ } from '@/components/FAQ';
import { SchemaFAQ } from '@/components/SchemaFAQ';

export const metadata: Metadata = {
  title: 'EUA Conecta – Assessoria para brasileiros nos EUA',
  description: 'Transição planejada e sem complicações. Entrevista de diagnóstico e suporte completo.',
};

const faqItems = [
  { q: 'O valor da entrevista é abatido?', a: 'Sim, 100% do valor da entrevista é abatido na contratação de qualquer pacote completo.' },
  { q: 'Vocês atendem em português?', a: 'Sim, toda a nossa equipe é bilíngue para eliminar barreiras.' },
  { q: 'Como funciona o pagamento?', a: 'O agendamento da entrevista é feito com pagamento via plataforma segura.' },
  { q: 'Quais cidades vocês atendem?', a: 'Atendemos nas principais cidades; confirme a disponibilidade durante a entrevista.' },
];

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustLogos />

      {/* Nova seção: Pessoas Físicas x Empresas */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-semibold mb-8">Assessoria para Pessoas Físicas e Empresas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pessoas Físicas */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-slate-900">Pessoas Físicas</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Chegada tranquila e adaptação completa: do desembarque às primeiras decisões (conta, celular, carro, moradia).
              </p>
              <ul className="mt-4 space-y-1 text-sm text-slate-700">
                <li>• Chegada segura, transfer e checklist personalizado</li>
                <li>• Abertura de conta, chip e serviços essenciais</li>
                <li>• Tour de ambientação, carro e aluguel de imóvel</li>
                <li>• Suporte online contínuo conforme o pacote</li>
              </ul>
              <div className="mt-5 flex gap-3">
                <a href="/pacotes"><Button>Ver Pacotes</Button></a>
                <a href="/contato"><Button variant="secondary">Tirar Dúvidas</Button></a>
              </div>
            </div>

            {/* Empresas */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-slate-900">Empresas</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Quer abrir uma empresa nos EUA, expandir o seu negócio, ou já está aqui e precisa formalizar? Cuidamos do processo ponta a ponta.
              </p>
              <ul className="mt-4 space-y-1 text-sm text-slate-700">
                <li className="flex items-center gap-2"><Building2 className="h-4 w-4 text-accent" /> Abertura de LLC/Corp e registro</li>
                <li className="flex items-center gap-2"><FileCheck className="h-4 w-4 text-accent" /> EIN, conta PJ e licenças</li>
                <li className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-accent" /> Compliance, endereço comercial e mailbox</li>
                <li className="flex items-center gap-2"><Rocket className="h-4 w-4 text-accent" /> Contábil/fiscal, operação e logística</li>
              </ul>
              <div className="mt-5 flex gap-3">
                <a href="/empresas"><Button>Ver Soluções</Button></a>
                <a href="/contato?assunto=empresas"><Button variant="secondary">Falar com Especialista</Button></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesGrid />
      <DifferentialsGrid />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-semibold mb-6">Perguntas Frequentes</h2>
          <FAQ items={faqItems} />
          <SchemaFAQ items={faqItems} />
        </div>
      </section>

      <Testimonials />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-2xl font-semibold">Pronto para dar o primeiro passo com segurança?</h2>
          <p className="mt-4 text-slate-600">Agende sua entrevista de diagnóstico e tenha um plano claro para a sua chegada.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a href="/pacotes"><Button size="lg">Agendar Diagnóstico</Button></a>
            <a href="/contato"><Button size="lg" variant="secondary">Falar com Especialista</Button></a>
          </div>
        </div>
      </section>
    </main>
  );
}
