"use client";

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { getUtmParams } from '@/lib/utm';

declare global {
	interface Window { }
}

const schema = z.object({
	name: z.string().min(2),
	email: z.string().email(),
	phone: z.string().optional(),
	subject: z.string().min(2),
	message: z.string().min(5),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
	const { register, handleSubmit, formState, reset } = useForm<FormValues>();

	const onSubmit = async (values: FormValues) => {
		const res = await fetch('/api/contato', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ ...values, ...getUtmParams() }),
		});
		if (res.ok) {
			alert('Mensagem enviada com sucesso!');
			reset();
		} else {
			alert('Falha ao enviar. Tente novamente.');
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<input className="w-full rounded border p-3" placeholder="Nome Completo" {...register('name', { required: true })} />
			<input className="w-full rounded border p-3" placeholder="E-mail" {...register('email', { required: true })} />
			<input className="w-full rounded border p-3" placeholder="Telefone (WhatsApp)" {...register('phone')} />
			<select className="w-full rounded border p-3" {...register('subject', { required: true })}>
				<option value="">Selecione um assunto</option>
				<option> Dúvida Geral</option>
				<option> Pacote Básico</option>
				<option> Pacote Intermediário</option>
				<option> Pacote Premium</option>
				<option> Pacote VIP</option>
			</select>
			<textarea className="w-full rounded border p-3" placeholder="Mensagem" rows={6} {...register('message', { required: true })} />
			<button type="submit" className="rounded-md bg-accent px-6 py-3 text-white font-medium shadow hover:opacity-95" disabled={formState.isSubmitting}>
				Enviar Mensagem
			</button>
		</form>
	);
}

