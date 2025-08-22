import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nós – EUA Conecta',
  description: 'Nossa missão, história e equipe por trás da EUA Conecta.',
};

export default function SobreNosPage() {
  const founders = [
    { role: 'Operações', bio: 'Responsável pela execução prática e logística na chegada: deslocamentos, agendas e resoluções do dia a dia.' },
    { role: 'Atendimento e Suporte', bio: 'Acolhimento e organização inicial, comunicação clara e acompanhamento próximo na adaptação.' },
    { role: 'Marketing e Administração', bio: 'Gestão, posicionamento e processos para garantir consistência, eficiência e comunicação com o público.' },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <section className="mb-16 max-w-3xl">
        <h2 className="text-3xl font-bold">Nossa Missão: Sua Tranquilidade em Primeiro Lugar</h2>
        <p className="mt-4 text-slate-700">
          A EUA Conecta nasceu do desejo de simplificar a jornada de brasileiros para os Estados Unidos. Nossa missão é
          proporcionar uma transição tranquila e organizada, oferecendo um suporte que vai além do profissional, tornando-se
          um verdadeiro ponto de apoio em um momento de tantas mudanças.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Quem Faz Acontecer</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {founders.map((f) => (
            <div key={f.role} className="rounded-lg border bg-white p-6 text-center">
              <div className="mx-auto h-28 w-28 rounded-full bg-slate-100" aria-hidden />
              <h3 className="mt-4 font-semibold text-slate-900">{f.role}</h3>
              <p className="mt-3 text-sm text-slate-600">{f.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
