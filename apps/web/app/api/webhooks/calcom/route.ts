import { NextResponse } from 'next/server';
import { getServerSupabase } from '@/lib/supabase';
import { getServerEnv } from '@/lib/env';
import crypto from 'crypto';

function verifySignature(rawBody: string, signature: string, secret?: string) {
	if (!secret) return true;
	const h = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
	return crypto.timingSafeEqual(Buffer.from(h), Buffer.from(signature || '', 'utf8'));
}

export async function POST(req: Request) {
	try {
		const raw = await req.clone().text();
		const payload = JSON.parse(raw || '{}');
		const env = getServerEnv();

		const sig = (req.headers.get('x-cal-signature') || '').trim();
		if (env.CALCOM_WEBHOOK_SECRET && !verifySignature(raw, sig, env.CALCOM_WEBHOOK_SECRET)) {
			return NextResponse.json({ received: false }, { status: 401 });
		}

		const supabase = getServerSupabase();
		await supabase.from('activity_log').insert({
			source: 'calcom',
			event_type: payload?.type || payload?.event || 'unknown',
			payload_json: payload,
		});

		if (payload?.type === 'booking.created' && payload?.data) {
			const email = payload.data?.attendee?.email;
			const name = payload.data?.attendee?.name;
			const calBookingId = String(payload.data?.id ?? payload.data?.uid);
			const start = payload.data?.startTime || payload.data?.start_time;
			const end = payload.data?.endTime || payload.data?.end_time;
			const timezone = payload.data?.timeZone || payload.data?.timezone;

			let customerId: string | null = null;
			if (email) {
				const { data: existing } = await supabase
					.from('customers')
					.select('id')
					.eq('email', email)
					.limit(1)
					.single();
				if (existing?.id) customerId = existing.id;
				else {
					const { data: created } = await supabase
						.from('customers')
						.insert({ email, name })
						.select('id')
						.single();
					customerId = created?.id ?? null;
				}
			}

			await supabase
				.from('bookings')
				.upsert({
					cal_booking_id: calBookingId,
					customer_id: customerId,
					start_at: start ? new Date(start).toISOString() : new Date().toISOString(),
					end_at: end ? new Date(end).toISOString() : new Date().toISOString(),
					status: 'confirmed',
					timezone: timezone ?? null,
				}, { onConflict: 'cal_booking_id' });
		}

		if ((payload?.type || '').startsWith('payment.') && payload?.data) {
			const provider = payload.data?.provider || 'stripe';
			const providerPaymentId = String(payload.data?.id || payload.data?.paymentId);
			const amountCents = Number(payload.data?.amount_cents || payload.data?.amount || 0);
			const currency = (payload.data?.currency || 'USD').toUpperCase();
			const status = payload.type.endsWith('succeeded') ? 'succeeded' : (payload.type.endsWith('failed') ? 'failed' : 'unknown');
			const calBookingId = payload.data?.bookingId ? String(payload.data.bookingId) : undefined;

			let bookingId: string | null = null;
			if (calBookingId) {
				const { data: existingBooking } = await supabase
					.from('bookings')
					.select('id')
					.eq('cal_booking_id', calBookingId)
					.single();
				bookingId = existingBooking?.id ?? null;
			}

			await supabase
				.from('payments')
				.upsert({
					provider,
					provider_payment_id: providerPaymentId,
					amount_cents: amountCents,
					currency,
					status,
					booking_id: bookingId,
				}, { onConflict: 'provider_payment_id' });
		}

		return NextResponse.json({ received: true });
	} catch (e) {
		return NextResponse.json({ received: false }, { status: 400 });
	}
}
