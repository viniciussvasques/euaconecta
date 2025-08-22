import { z } from 'zod';

export const serverEnvSchema = z.object({
	SUPABASE_SERVICE_ROLE_KEY: z.string().min(10),
	SUPABASE_URL: z.string().url(),
	SMTP_HOST: z.string().min(1),
	SMTP_PORT: z.coerce.number().default(587),
	SMTP_USER: z.string().min(1),
	SMTP_PASSWORD: z.string().min(1),
	SMTP_FROM: z.string().email(),
	CALCOM_WEBHOOK_SECRET: z.string().min(10).optional(),
});

export const clientEnvSchema = z.object({
	NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
	NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(10),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;
export type ClientEnv = z.infer<typeof clientEnvSchema>;

export function getServerEnv(): ServerEnv {
	const parsed = serverEnvSchema.safeParse({
		SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
		SUPABASE_URL: process.env.SUPABASE_URL,
		SMTP_HOST: process.env.SMTP_HOST,
		SMTP_PORT: process.env.SMTP_PORT,
		SMTP_USER: process.env.SMTP_USER,
		SMTP_PASSWORD: process.env.SMTP_PASSWORD,
		SMTP_FROM: process.env.SMTP_FROM,
		CALCOM_WEBHOOK_SECRET: process.env.CALCOM_WEBHOOK_SECRET,
	});
	if (!parsed.success) {
		console.error(parsed.error.flatten().fieldErrors);
		throw new Error('Variáveis de ambiente do servidor inválidas');
	}
	return parsed.data;
}

export function getClientEnv(): ClientEnv {
	const parsed = clientEnvSchema.safeParse({
		NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
		NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
	});
	if (!parsed.success) {
		console.error(parsed.error.flatten().fieldErrors);
		throw new Error('Variáveis de ambiente do cliente inválidas');
	}
	return parsed.data;
}

