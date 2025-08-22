import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contato – EUA Conecta',
  description: 'Fale com a equipe da EUA Conecta para tirar suas dúvidas.',
};

export default function ContatoPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold mb-8">Fale Conosco</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <ContactForm />
        <aside>
          <h3 className="font-semibold text-slate-900">Contato Direto</h3>
          <ul className="mt-2 text-slate-700">
            <li>E-mail: contato@euaconecta.com</li>
            <li>WhatsApp: +1 (555) 000-0000</li>
          </ul>
          <div className="mt-6 text-slate-600 text-sm">Redes sociais: Instagram, Facebook…</div>
        </aside>
      </div>
    </main>
  );
}
