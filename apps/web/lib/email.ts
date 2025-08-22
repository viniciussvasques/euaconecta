import nodemailer from 'nodemailer';
import { getServerEnv } from './env';

export function getTransport() {
	const env = getServerEnv();
	return nodemailer.createTransport({
		host: env.SMTP_HOST,
		port: env.SMTP_PORT,
		secure: env.SMTP_PORT === 465,
		auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
	});
}

export async function sendMail(to: string, subject: string, html: string) {
	const env = getServerEnv();
	const transport = getTransport();
	await transport.sendMail({ from: env.SMTP_FROM, to, subject, html });
}

