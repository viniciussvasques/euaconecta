import { Button } from '@/components/ui/Button';

export function Hero() {
	return (
		<section className="relative overflow-hidden bg-slate-900">
			{/* background generated */}
			<div className="absolute inset-0">
				<img src="/hero" alt="" className="w-full h-full object-cover opacity-80" />
				<div className="absolute inset-0 bg-black/45" />
			</div>

			<div className="relative mx-auto max-w-6xl px-6 py-28">
				<div className="max-w-2xl text-white">
					<h1 className="text-4xl md:text-5xl font-bold tracking-tight">Viva o novo capítulo nos EUA com tranquilidade e apoio de verdade.</h1>
					<p className="mt-6 text-lg text-white/90">
						Nós já estivemos no seu lugar. Por isso, guiamos sua chegada com empatia, organização e segurança – do primeiro dia até a sua adaptação.
					</p>
					<div className="mt-10 flex gap-3">
						<a href="/pacotes"><Button size="lg">Começar pelo Diagnóstico</Button></a>
						<a href="/contato"><Button size="lg" variant="secondary">Falar com um Especialista</Button></a>
					</div>
				</div>
			</div>
		</section>
	);
}
