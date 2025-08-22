type Testimonial = { name: string; text: string; stars?: number };

const testimonials: Testimonial[] = [
	{ name: 'Ana P.', text: 'Equipe incrível! Tornaram minha chegada muito mais tranquila.', stars: 5 },
	{ name: 'Carlos M.', text: 'Atendimento humanizado e prático. Recomendo muito.', stars: 5 },
	{ name: 'Mariana R.', text: 'A consultoria me deu clareza e segurança nas primeiras semanas.', stars: 5 },
];

export function Testimonials() {
	return (
		<section className="py-16 bg-slate-50">
			<div className="mx-auto max-w-6xl px-6">
				<h2 className="text-2xl font-semibold mb-8">O que Nossos Clientes Dizem</h2>
				<div className="grid md:grid-cols-3 gap-6">
					{testimonials.map((t) => (
						<figure key={t.name} className="rounded-lg border bg-white p-6">
							<blockquote className="text-slate-700">“{t.text}”</blockquote>
							<figcaption className="mt-4 text-sm text-slate-600">{t.name} • {'★★★★★'.slice(0, t.stars || 5)}</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
}

