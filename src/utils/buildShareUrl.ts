export function buildShareUrl(page: 'overview' | 'tickets' | 'merch', origin = ''): string {
  const base = origin || (typeof window !== 'undefined' ? window.location.origin : '');
  return page === 'overview' ? ${base}/ : ${base}/?page=;
}
