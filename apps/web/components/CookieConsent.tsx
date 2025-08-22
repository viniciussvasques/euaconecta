'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const STORAGE_KEY = 'cookie_consent_v1';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      setVisible(!v);
    } catch {}
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ acceptedAt: Date.now() }));
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t">
      <div className="mx-auto max-w-6xl px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="text-sm text-slate-700">
          Usamos cookies para melhorar sua experiência e analisar o uso do site. Ao continuar, você concorda com nossa{' '}
          <Link href="/cookies" className="underline">Política de Cookies</Link> e{' '}
          <Link href="/privacidade" className="underline">Política de Privacidade</Link>.
        </p>
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={accept}>Concordo</Button>
          <Link href="/cookies" className="text-sm text-accent font-medium">Saiba mais</Link>
        </div>
      </div>
    </div>
  );
}
