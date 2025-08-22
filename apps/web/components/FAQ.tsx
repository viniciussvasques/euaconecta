type QA = { q: string; a: string };

export function FAQ({ items }: { items: QA[] }) {
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <details key={it.q} className="rounded-lg border bg-white p-4">
          <summary className="cursor-pointer select-none font-medium text-slate-900">{it.q}</summary>
          <div className="mt-2 text-sm text-slate-700">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
