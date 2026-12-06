/** @jsxRuntime automatic */
import type { TechNode } from '../../../data/hero';

export function FloatingTechCard({ node }: { node: TechNode }) {
  return <g transform={`translate(${node.x} ${node.y})`} className={node.secondary ? 'wt-extra' : undefined}>
    <g className="wt-tech">
      <rect x="-67" y="-20" width="134" height="40" rx="9" fill="url(#wt-card)" stroke="#744c49" />
      <g transform="translate(-55 -10) scale(.85)" fill="none" stroke="var(--wt-ink-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={node.icon} /></g>
      <text x="-26" y="6" fill="#fff1ec" fontSize="17" fontWeight="550">{node.label}</text>
    </g>
  </g>;
}
