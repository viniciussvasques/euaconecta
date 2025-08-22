import { createClient } from '@supabase/supabase-js';
import { getServerEnv, getClientEnv } from './env';

export function getServerSupabase() {
	const env = getServerEnv();
	return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
		auth: { persistSession: false },
	});
}

export function getBrowserSupabase() {
	const env = getClientEnv();
	return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
		auth: { persistSession: true },
	});
}

