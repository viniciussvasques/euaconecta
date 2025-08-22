import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade – EUA Conecta',
  description: 'Como coletamos, usamos e protegemos seus dados.',
};

export default function PrivacidadePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Política de Privacidade</h1>
      <p className="text-slate-700 mb-4">Esta política descreve como tratamos dados pessoais conforme legislação aplicável (LGPD/GDPR quando aplicável).</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Dados Coletados</h2>
      <ul className="list-disc list-inside text-slate-700 space-y-1">
        <li>Identificação e contato (nome, e-mail, telefone).</li>
        <li>Dados do projeto/empresa fornecidos voluntariamente em formulários.</li>
        <li>Dados técnicos (cookies, IP, navegação) para análise e segurança.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Base Legal e Finalidades</h2>
      <ul className="list-disc list-inside text-slate-700 space-y-1">
        <li>Execução de contrato/medidas preliminares (atendimento, propostas, prestação de serviços).</li>
        <li>Legítimo interesse (melhoria de serviços, segurança, analytics) respeitando seus direitos.</li>
        <li>Consentimento quando exigido (ex.: comunicações de marketing, cookies não essenciais).</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Compartilhamento</h2>
      <p className="text-slate-700">Com parceiros necessários à execução (contabilidade, bancos, logística, plataformas) sob confidencialidade e somente no necessário.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Retenção e Segurança</h2>
      <p className="text-slate-700">Mantemos dados pelo tempo necessário às finalidades/obrigações legais. Adotamos controles técnicos e organizacionais compatíveis com o risco.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Seus Direitos</h2>
      <p className="text-slate-700">Você pode solicitar acesso, correção, portabilidade, revogação de consentimento e exclusão quando aplicável. Contato: contato@euaconecta.com.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Cookies</h2>
      <p className="text-slate-700">Usamos cookies para funcionalidade, analytics e, se autorizado, marketing. Você pode gerenciar cookies no navegador ou na nossa barra de consentimento.</p>

      <p className="text-slate-500 mt-8 text-sm">Última atualização: {new Date().toLocaleDateString('pt-BR')}.</p>
    </main>
  );
}
