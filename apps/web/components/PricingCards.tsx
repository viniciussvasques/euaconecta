import { PRICING_PLANS, INTERVIEW } from '@/lib/pricing';

function formatPrice(v: number | 'custom') {
	if (v === 'custom') return 'Sob consulta';
	return `US$ ${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function InterviewCard() {
	const p = INTERVIEW;
	return (
		<div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
			<div className="flex items-baseline justify-between">
				<h3 className="font-semibold text-slate-900">{p.name}</h3>
				<div className="text-sm text-slate-500">{formatPrice(p.priceUsd)}</div>
			</div>
			<p className="mt-2 text-sm text-slate-600">{p.tagline}</p>
			<ul className="mt-4 space-y-1 text-sm text-slate-700">
				{p.features.map((f) => <li key={f}>• {f}</li>)}
			</ul>
			<a className="mt-4 inline-block text-accent font-medium" href="#agendar">Agendar e Pagar Agora →</a>
		</div>
	);
}

export function PricingCards() {
	return (
		<div className="grid md:grid-cols-4 gap-6">
			{PRICING_PLANS.map((p) => (
				<div key={p.key} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
					<div className="flex items-baseline justify-between">
						<h3 className="font-semibold text-slate-900">{p.name}</h3>
						<div className="text-sm text-slate-500">{formatPrice(p.priceUsd)}</div>
					</div>
					<p className="mt-2 text-sm text-slate-600">{p.tagline}</p>
					<ul className="mt-4 space-y-1 text-sm text-slate-700">
						{p.features.map((f) => <li key={f}>✅ {f}</li>)}
					</ul>
					<a className="mt-4 inline-block text-accent font-medium" href={'/contato?interesse=' + encodeURIComponent(p.name)}>
						Quero Saber Mais →
					</a>
				</div>
			))}
		</div>
	);
}
