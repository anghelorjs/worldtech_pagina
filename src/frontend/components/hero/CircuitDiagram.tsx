/** @jsxRuntime automatic */
import { hero } from '../../../data/hero';
import { FloatingTechCard } from './FloatingTechCard';

function Processor() {
  return <g>
    <ellipse cx="301" cy="204" rx="117" ry="52" fill="url(#wt-halo)" />
    {[17, 10, 3].map((dy) => <path key={dy} transform={`translate(0 ${dy})`} d="m223 177 77-43 77 43v7l-77 43-77-43z" fill="#251516" stroke="#98625d" />)}
    <path d="m221 176 79-44 79 44-79 44z" fill="url(#wt-metal)" stroke="#ffc6ba" strokeWidth="1.5" />
    <path d="m232 176 68-38 68 38-68 38z" fill="url(#wt-core)" stroke="#744c48" />
    <g transform="matrix(1 -.55 .97 .55 300 176)" fill="none" stroke="#fff1e7" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="m-12-7-10 7 10 7m24-14 10 7-10 7m-8-19-8 24" />
    </g>
  </g>;
}

export function CircuitDiagram({ animate = false }: { animate?: boolean }) {
  return <svg className="wt-circuit" viewBox="0 30 600 320" role="img" aria-labelledby="wt-diagram-title">
    <title id="wt-diagram-title">Servicios conectados al núcleo de World Tech: {hero.technologies.map(n => n.label).join(', ')}.</title>
    <defs>
      <linearGradient id="wt-metal" x2=".8" y2="1"><stop stopColor="#f1c7b7"/><stop offset=".28" stopColor="#9f665e"/><stop offset=".65" stopColor="#34272a"/><stop offset="1" stopColor="#9c665b"/></linearGradient>
      <linearGradient id="wt-core" x2="1" y2="1"><stop stopColor="#79514c"/><stop offset="1" stopColor="#291d21"/></linearGradient>
      <linearGradient id="wt-card" x2=".4" y2="1"><stop stopColor="#302529"/><stop offset="1" stopColor="#171519"/></linearGradient>
      <radialGradient id="wt-halo"><stop stopColor="var(--wt-accent)" stopOpacity=".5"/><stop offset="1" stopColor="var(--wt-accent)" stopOpacity="0"/></radialGradient>
    </defs>
    <g fill="none" strokeLinejoin="round">
      {hero.technologies.map((node, index) => <g key={node.label} className={node.secondary ? 'wt-extra' : undefined}>
        <path d={node.route} transform="translate(0 6)" stroke="#643934" strokeWidth="1"/>
        <path d={node.route} transform="translate(0 11)" stroke="#4a2c2a" strokeWidth="1"/>
        <path d={node.route} stroke="#c17a70" strokeWidth="1.5"/>
        {animate && <g><circle r="6" fill="var(--wt-accent)" opacity=".25"/><circle r="2.7" fill="#ffe3cd"/>
          <animateMotion path={node.route} dur="3.2s" begin={`-${index * .53}s`} repeatCount="indefinite"/>
        </g>}
      </g>)}
    </g>
    <Processor />
    {hero.technologies.map(node => <FloatingTechCard key={node.label} node={node} />)}
  </svg>;
}
