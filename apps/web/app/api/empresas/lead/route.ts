import { NextResponse } from 'next/server';
import { getServerSupabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const supabase = getServerSupabase();
    const { data, error } = await supabase.from('company_leads').insert({
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company,
      industry: body.industry,
      revenue_range: body.revenue_range,
      target_state: body.target_state,
      timeline: body.timeline,
      needs: body.needs || [],
      message: body.message,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

