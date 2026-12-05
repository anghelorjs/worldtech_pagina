import { useEffect, useState } from 'react';

let pageVisit: Promise<number> | undefined;

async function fetchCount(method: 'GET' | 'POST') {
  const response = await fetch(import.meta.env.BASE_URL + 'api/visitas.php', { method, cache: 'no-store' });
  if (!response.ok) throw new Error('Contador no disponible');
  const data: unknown = await response.json();
  if (!data || typeof data !== 'object' || !('total' in data) ||
      typeof data.total !== 'number' || !Number.isSafeInteger(data.total) || data.total < 0) {
    throw new Error('Total inválido');
  }
  return data.total;
}

export function useVisitCount() {
  const [count, setCount] = useState<number>();
  useEffect(() => {
    let active = true;
    function update(total: number) {
      if (active) setCount(previous => Math.max(previous ?? 0, total));
    }
    pageVisit ??= fetchCount('POST');
    void pageVisit.then(update).catch(() => {});
    const timer = window.setInterval(() => {
      if (!document.hidden) void fetchCount('GET').then(update).catch(() => {});
    }, 60_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);
  return count?.toLocaleString('es-BO') ?? '—';
}
