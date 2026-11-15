import { useState } from 'react';
import type { Cliente } from '../../../data/clientes';
import Icon from './Icon';

export default function ClientMarquee({ items }: { items: readonly Cliente[] }) {
  const [paused, setPaused] = useState(false);
  if (!items.length) return null;
  return <>
    <div className="client-marquee mx-auto mt-8 max-w-[1240px]" data-paused={paused}>
      <div className="client-track">
        {[false, true].map(duplicate => <ul key={String(duplicate)} className="client-group" aria-label={duplicate ? undefined : 'Logotipos de empresas'} aria-hidden={duplicate || undefined}>
          {items.map(cliente => <li key={cliente.id} className="flex h-24 w-48 items-center justify-center rounded-xl border border-line bg-panel p-4">
            <img src={cliente.logo} alt={duplicate ? '' : cliente.nombre} width={cliente.width} height={cliente.height} loading="lazy" decoding="async" className="h-12 w-full object-contain grayscale transition-[filter] duration-300 hover:grayscale-0" />
          </li>)}
        </ul>)}
      </div>
    </div>
    <div className="mt-5 flex justify-center"><button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="hidden items-center gap-2 rounded px-3 py-2 text-xs text-muted hover:text-accent motion-safe:inline-flex"><Icon name={paused ? 'play' : 'pause'} className="h-3.5 w-3.5" />{paused ? 'Reanudar logos' : 'Pausar logos'}</button></div>
  </>;
}
