'use client';

import { Button } from '@/components/ui/Button';

export function StickyCTA() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur border-t p-3 flex items-center justify-between">
      <a href="/pacotes" className="text-sm font-medium text-accent">Agendar Diagnóstico</a>
      <a href="/contato" className="ml-3"><Button size="sm">Falar com Especialista</Button></a>
    </div>
  );
}

