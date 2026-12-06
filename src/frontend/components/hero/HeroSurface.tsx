/** @jsxRuntime automatic */
import { hero } from '../../../data/hero';
import { CircuitDiagram } from './CircuitDiagram';
import { HeroBackground } from './HeroBackground';
import { HeroCTA } from './HeroCTA';
import { HeroTitle } from './HeroTitle';
import { ScrollTransition } from './ScrollTransition';
import type { Ref } from 'react';

interface Props {
  sectionRef?: Ref<HTMLElement>;
  running?: boolean;
  paused?: boolean;
  onPause?: () => void;
}

export function HeroSurface({ sectionRef, running, paused, onPause }: Props) {
  return <section ref={sectionRef} id="inicio" className="wt-hero">
    <HeroBackground />
    <div className="wt-layout">
      <div className="wt-copy">
        <p className="wt-eyebrow"><i aria-hidden="true" />{hero.eyebrow}</p>
        <HeroTitle lines={hero.title} />
        <p className="wt-subtitle">{hero.subtitle}</p>
        <div className="wt-actions"><HeroCTA link={hero.primary} primary /><HeroCTA link={hero.secondary} /></div>
      </div>
      <div className="wt-figure"><CircuitDiagram animate={running} /></div>
    </div>
    <div className="wt-hero-foot">
      <a href="#sobre-nosotros"><span aria-hidden="true">↓</span> {hero.discover}</a>
      {onPause && <button type="button" className="wt-pause" aria-pressed={paused} aria-label="Pausar animación del circuito" onClick={onPause}>{paused ? '▶' : 'Ⅱ'}</button>}
    </div>
    <ScrollTransition />
  </section>;
}
