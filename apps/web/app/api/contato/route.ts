import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSupabase } from '@/lib/supabase';
import { sendMail } from '@/lib/email';

const schema = z.object({
	name: z.string().min(2),
	email: z.string().email(),
	phone: z.string().optional(),
	subject: z.string().min(2),
	message: z.string().min(5),
});

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const data = schema.parse(body);

		const supabase = getServerSupabase();
		await supabase.from('contacts').insert({
			name: data.name,
			email: data.email,
			phone: data.phone,
			subject: data.subject,
			message: data.message,
		});

		await sendMail(data.email, 'Recebemos sua mensagem – EUA Conecta', `<p>Olá ${data.name}, recebemos sua mensagem. Em breve retornaremos.</p>`);
		await sendMail(process.env.SMTP_FROM as string, 'Novo contato – EUA Conecta', `<pre>${JSON.stringify(data, null, 2)}</pre>`);

		return NextResponse.json({ ok: true });
	} catch (err) {
		return NextResponse.json({ ok: false }, { status: 400 });
	}
}
