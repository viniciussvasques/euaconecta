import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso – EUA Conecta',
  description: 'Condições de uso do site e dos serviços.',
};

export default function TermosPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Termos de Uso</h1>
      <p className="text-slate-700 mb-4">Ao usar este site e/ou contratar nossos serviços, você concorda com estes termos. Alguns serviços podem exigir contratos e políticas adicionais.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Uso do Site</h2>
      <p className="text-slate-700">O conteúdo tem caráter informativo e pode ser alterado sem aviso. Não garantimos disponibilidade contínua do site.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Serviços e Obrigações do Cliente</h2>
      <ul className="list-disc list-inside text-slate-700 space-y-1">
        <li>O cliente é responsável por fornecer informações verdadeiras e completas e por decisões tomadas com base em orientações prestadas.</li>
        <li>Serviços de terceiros (contabilidade, bancos, plataformas) possuem termos próprios e podem exigir aprovação/análise independente.</li>
        <li>O cliente reconhece que prazos e resultados dependem de fatores externos (autoridades, terceiros, disponibilidade de agenda).</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Limitação de Responsabilidade</h2>
      <p className="text-slate-700">Na máxima extensão permitida por lei, não nos responsabilizamos por: (i) perdas indiretas, lucros cessantes, danos emergentes; (ii) atos, omissões ou atrasos de terceiros/autoridades; (iii) decisões ou ações do cliente baseadas em recomendações. Nossa responsabilidade agregada, se houver, limita-se ao valor efetivamente pago pelos serviços diretamente relacionados ao evento.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Isenção de Garantias</h2>
      <p className="text-slate-700">Os serviços são prestados “no estado em que se encontram” e “conforme disponibilidade”. Não garantimos aprovação por autoridades, prazos específicos, resultados financeiros ou comerciais.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Força Maior</h2>
      <p className="text-slate-700">Não seremos responsáveis por atrasos/falhas decorrentes de eventos além do nosso controle razoável (ex.: greves, falhas de provedores, indisponibilidade de plataformas, catástrofes, decisões governamentais).</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Propriedade Intelectual</h2>
      <p className="text-slate-700">Textos, marcas e materiais do site pertencem à EUA Conecta ou licenciantes e não podem ser usados sem autorização.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Alterações</h2>
      <p className="text-slate-700">Podemos atualizar estes termos a qualquer momento. A versão vigente será publicada nesta página com a data da última atualização.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">8. Lei Aplicável e Foro</h2>
      <p className="text-slate-700">Aplica-se a legislação do local de estabelecimento da EUA Conecta. Fica eleito o foro competente desse local, com renúncia a qualquer outro, para dirimir eventuais controvérsias.</p>

      <p className="text-slate-500 mt-8 text-sm">Última atualização: {new Date().toLocaleDateString('pt-BR')}.</p>
    </main>
  );
}
