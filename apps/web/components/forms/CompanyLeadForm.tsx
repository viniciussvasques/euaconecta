'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { getUtmParams } from '@/lib/utm';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  industry: z.string().optional(),
  revenue_range: z.string().optional(),
  target_state: z.string().optional(),
  timeline: z.string().optional(),
  needs: z.array(z.string()).optional(),
  message: z.string().optional(),
});

type Values = z.infer<typeof schema>;

const NEEDS = [
  'Abertura de empresa', 'EIN', 'Conta PJ', 'Licenças', 'Contábil/Fiscal', 'Logística/3PL', 'E-commerce/Marketplaces', 'B2B/Parcerias', 'Marketing/Performance'
];

export function CompanyLeadForm() {
  const [step, setStep] = useState(1);
  const { register, handleSubmit, setValue, getValues, formState } = useForm<Values>();
  const [utms, setUtms] = useState<Record<string,string>>({});

  useEffect(() => { setUtms(getUtmParams()); }, []);

  const toggleNeed = (n: string) => {
    const current = getValues('needs') || [];
    if (current.includes(n)) setValue('needs', current.filter(i => i !== n));
    else setValue('needs', [...current, n]);
  };

  const onSubmit = async (values: Values) => {
    const res = await fetch('/api/empresas/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, ...utms }),
    });
    if (res.ok) alert('Recebemos suas informações. Em breve entraremos em contato.');
    else alert('Falha ao enviar. Tente novamente.');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {step === 1 && (
        <div className="grid md:grid-cols-2 gap-4">
          <input className="w-full rounded border p-3" placeholder="Nome" {...register('name', { required: true })} />
          <input className="w-full rounded border p-3" placeholder="E-mail" {...register('email', { required: true })} />
          <input className="w-full rounded border p-3" placeholder="Telefone" {...register('phone')} />
          <input className="w-full rounded border p-3" placeholder="Empresa" {...register('company')} />
          <input className="w-full rounded border p-3" placeholder="Setor (ex.: Varejo)" {...register('industry')} />
          <select className="w-full rounded border p-3" {...register('revenue_range')}>
            <option value="">Faixa de faturamento</option>
            <option>Até US$ 100k</option>
            <option>US$ 100k–500k</option>
            <option>US$ 500k–1M</option>
            <option>US$ 1M–5M</option>
            <option>US$ 5M+</option>
          </select>
        </div>
      )}

      {step === 2 && (
        <div className="grid md:grid-cols-2 gap-4">
          <input className="w-full rounded border p-3" placeholder="Estado alvo (ex.: FL, TX)" {...register('target_state')} />
          <select className="w-full rounded border p-3" {...register('timeline')}>
            <option value="">Prazo</option>
            <option>Imediato</option>
            <option>30–60 dias</option>
            <option>3–6 meses</option>
          </select>
          <div className="md:col-span-2">
            <div className="text-sm font-medium mb-2">Principais necessidades</div>
            <div className="grid md:grid-cols-3 gap-2">
              {NEEDS.map(n => (
                <button key={n} type="button" onClick={() => toggleNeed(n)} className="border rounded px-3 py-2 text-sm hover:bg-slate-50">
                  {n}
                </button>
              ))}
            </div>
          </div>
          <textarea className="w-full rounded border p-3 md:col-span-2" rows={5} placeholder="Contexto adicional" {...register('message')} />
        </div>
      )}

      <div className="flex justify-between">
        <Button type="button" variant="secondary" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}>Voltar</Button>
        {step < 2 ? (
          <Button type="button" onClick={() => setStep(2)}>Continuar</Button>
        ) : (
          <Button type="submit" disabled={formState.isSubmitting}>Enviar</Button>
        )}
      </div>
    </form>
  );
}

