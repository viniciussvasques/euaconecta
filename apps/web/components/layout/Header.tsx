'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export function Header() {
	const [open, setOpen] = useState(false);
	const pathname = usePathname();
	const isEmpresas = pathname?.startsWith('/empresas');
	return (
		<header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40 shadow-sm">
			<div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
				<Link href="/" aria-label="Página inicial">
					<Image src={isEmpresas ? '/logo-empresas.svg' : '/logo.svg'} alt="EUA Conecta" width={200} height={32} priority />
				</Link>
				<nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
					<Link href="/pacotes">Pacotes</Link>
					<Link href="/empresas">Empresas</Link>
					<Link href="/sobre-nos">Sobre Nós</Link>
					<Link href="/contato">Contato</Link>
				</nav>
				<div className="flex items-center gap-3">
					<Link href={isEmpresas ? '/contato?assunto=empresas' : '/pacotes'} aria-label="Agendar entrevista ou falar com especialista">
						<Button size="sm">{isEmpresas ? 'Falar com Especialista' : 'Agendar Entrevista'}</Button>
					</Link>
					<button className="md:hidden p-2" aria-label="Abrir menu" onClick={() => setOpen(!open)}>
						<span className="block h-0.5 w-5 bg-slate-900 mb-1" />
						<span className="block h-0.5 w-5 bg-slate-900 mb-1" />
						<span className="block h-0.5 w-5 bg-slate-900" />
					</button>
				</div>
			</div>
			{open && (
				<div className="md:hidden border-t bg-white">
					<div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-3 text-sm">
						<Link href="/pacotes" onClick={() => setOpen(false)}>Pacotes</Link>
						<Link href="/empresas" onClick={() => setOpen(false)}>Empresas</Link>
						<Link href="/sobre-nos" onClick={() => setOpen(false)}>Sobre Nós</Link>
						<Link href="/contato" onClick={() => setOpen(false)}>Contato</Link>
					</div>
				</div>
			)}
		</header>
	);
}
