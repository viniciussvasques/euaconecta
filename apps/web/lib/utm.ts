export function getUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const url = new URL(window.location.href);
  const params: Record<string, string> = {};
  ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(k => {
    const v = url.searchParams.get(k);
    if (v) params[k] = v;
  });
  return params;
}
