import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviso de Cookies – EUA Conecta',
  description: 'Informações sobre o uso de cookies neste site.',
};

export default function CookiesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Aviso de Cookies</h1>
      <p className="text-slate-700 mb-4">Usamos cookies para melhorar a experiência, medir desempenho e, quando autorizado, personalizar conteúdo.</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Categorias</h2>
      <ul className="list-disc list-inside text-slate-700 space-y-1">
        <li>Estritamente necessários: funcionalidade básica do site.</li>
        <li>Analytics: métricas de navegação e desempenho (ex.: GA4).</li>
        <li>Marketing (opcional): personalização e remarketing.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Gerenciamento</h2>
      <p className="text-slate-700">Você pode gerenciar cookies no seu navegador e usar nossa barra de consentimento para aceitar/revogar cookies não essenciais.</p>

      <p className="text-slate-500 mt-8 text-sm">Última atualização: {new Date().toLocaleDateString('pt-BR')}.</p>
    </main>
  );
}
