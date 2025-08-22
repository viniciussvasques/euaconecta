import type { Metadata } from 'next';
import { CalEmbed } from '@/components/CalEmbed';
import { Button } from '@/components/ui/Button';
import { PricingCards, InterviewCard } from '@/components/PricingCards';
import { ExportCsvButton } from '@/components/ExportCsvButton';

export const metadata: Metadata = {
  title: 'Pacotes – EUA Conecta',
  description: 'Entrevista de Diagnóstico e planos sob medida para sua chegada aos EUA',
};

export default function PacotesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <section className="mb-8">
        <h2 className="text-3xl font-bold">Comece com o Pé Direito: Agende sua Entrevista de Diagnóstico</h2>
        <p className="mt-4 text-slate-700 max-w-3xl">
          Nossa entrevista por videoconferência de até 1 hora é o ponto de partida ideal. Nela, faremos um diagnóstico
          completo das suas necessidades, tiraremos suas principais dúvidas e criaremos um checklist personalizado para o seu
          processo. O valor pago é 100% abatido na contratação de qualquer pacote completo.
        </p>
      </section>

      <section className="mb-16">
        <InterviewCard />
        <div id="agendar" className="mt-8">
          <CalEmbed />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Encontre o Pacote Perfeito para sua Necessidade</h2>
          <ExportCsvButton />
        </div>
        <PricingCards />
      </section>
    </main>
  );
}
