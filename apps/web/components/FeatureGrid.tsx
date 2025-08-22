import { Plane, Speech, Wallet, BadgeCheck } from 'lucide-react';

type Item = { title: string; description: string; icon: React.ReactNode };

const services: Item[] = [
	{ title: 'Básico', description: 'Para uma chegada segura e essencial', icon: <Plane className="h-5 w-5 text-accent" /> },
	{ title: 'Intermediário', description: 'Orientação nas primeiras semanas', icon: <BadgeCheck className="h-5 w-5 text-accent" /> },
	{ title: 'Premium', description: 'Adaptação completa no primeiro mês', icon: <Wallet className="h-5 w-5 text-accent" /> },
	{ title: 'VIP', description: 'Experiência personalizada ponta-a-ponta', icon: <Speech className="h-5 w-5 text-accent" /> },
];

const diffs: Item[] = [
	{ title: 'Atendimento Humanizado', description: 'Apoio empático e próximo', icon: <Speech className="h-5 w-5 text-accent" /> },
	{ title: 'Equipe Bilíngue', description: 'Comunicação sem barreiras', icon: <BadgeCheck className="h-5 w-5 text-accent" /> },
	{ title: 'Preços Competitivos', description: 'Valor real e pacotes flexíveis', icon: <Wallet className="h-5 w-5 text-accent" /> },
	{ title: 'Experiência Real', description: 'Quem já trilhou este caminho', icon: <Plane className="h-5 w-5 text-accent" /> },
];

export function ServicesGrid() {
	return (
		<section className="py-16">
			<div className="mx-auto max-w-6xl px-6">
				<h2 className="text-2xl font-semibold mb-8">Assessoria Completa em Todas as Etapas</h2>
				<div className="grid md:grid-cols-4 gap-6">
					{services.map((s) => (
						<div key={s.title} className="rounded-xl border p-6 bg-white shadow-sm">
							<div className="flex items-center gap-2"><span>{s.icon}</span><h3 className="font-semibold text-slate-900">{s.title}</h3></div>
							<p className="mt-2 text-sm text-slate-600">{s.description}</p>
							<a className="mt-4 inline-block text-accent font-medium" href="/pacotes">Saiba mais →</a>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function DifferentialsGrid() {
	return (
		<section className="py-16 bg-slate-50">
			<div className="mx-auto max-w-6xl px-6">
				<h2 className="text-2xl font-semibold mb-8">Mais que uma Assessoria, um Apoio Humano e Eficiente</h2>
				<div className="grid md:grid-cols-4 gap-6">
					{diffs.map((d) => (
						<div key={d.title} className="rounded-xl border p-6 bg-white shadow-sm">
							<div className="flex items-center gap-2"><span>{d.icon}</span><h3 className="font-semibold text-slate-900">{d.title}</h3></div>
							<p className="mt-2 text-sm text-slate-600">{d.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

