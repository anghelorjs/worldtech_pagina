import { useEffect, useRef, useState } from 'react';
import { useVisitCount } from '../../hooks/useVisitCount';

const ICONS = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
  </svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>,
];

interface StatsCarouselProps {
  stats: { value: string; label: string }[];
}

function move(track: HTMLDivElement, direction: number) {
  const card = track.firstElementChild as HTMLElement | null;
  if (!card) return;
  const limit = track.scrollWidth - track.clientWidth;
  const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
  let next = track.scrollLeft + direction * step;
  if (direction > 0 && track.scrollLeft >= limit - 1) next = 0;
  if (direction < 0 && track.scrollLeft <= 1) next = limit;
  track.scrollTo({ left: next, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

export default function StatsCarousel({ stats }: StatsCarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const visitCount = useVisitCount();
  const [overflow, setOverflow] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setOverflow(element.scrollWidth > element.clientWidth + 1));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !overflow) return;
    const timer = window.setInterval(() => {
      const element = track.current;
      if (element && !document.hidden && !element.matches(':hover')) move(element, 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, overflow]);

  function advance(direction: number) {
    setPaused(true);
    if (track.current) move(track.current, direction);
  }

  return (
    <section aria-label="Estadísticas de la empresa">
      <div ref={track} tabIndex={0} aria-label="Recorrer estadísticas"
        onFocus={() => setPaused(true)} onPointerDown={() => setPaused(true)}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
        {stats.map(({ label, value }, index) => (
          <div key={label} className="min-w-48 flex-1 snap-start rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            <span aria-hidden="true" className="mb-3 block text-indigo-700 dark:text-cyan-300">{ICONS[index]}</span>
            <strong className="block text-3xl tabular-nums">{label === 'Visitas' ? visitCount : value}</strong>
            <span className="text-sm text-slate-600 dark:text-slate-300">{label}</span>
          </div>
        ))}
      </div>
      {overflow && <div className="mt-3 flex justify-center gap-3 text-slate-800 dark:text-white">
        <button type="button" aria-label="Estadística anterior" onClick={() => advance(-1)} className="rounded-full border px-4 py-2">←</button>
        <button type="button" className="rounded-full border px-4 py-2" onClick={() => setPaused(!paused)}>{paused ? 'Reanudar' : 'Pausar'}</button>
        <button type="button" aria-label="Estadística siguiente" onClick={() => advance(1)} className="rounded-full border px-4 py-2">→</button>
      </div>}
    </section>
  );
}
