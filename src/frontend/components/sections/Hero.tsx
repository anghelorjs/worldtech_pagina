import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSurface } from '../hero/HeroSurface';
import HeroSEO from './HeroSEO';
import SchemaHome from './SchemaHome';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const media = gsap.matchMedia();
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      setMotion(true);
      gsap.fromTo('.wt-transition-light', { opacity: .18 }, {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: element, start: 'bottom 96%', end: 'bottom 36%', scrub: true },
      });
      return () => setMotion(false);
    }, element);

    if (!paused) media.add('(hover: hover) and (pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const layers = [element.querySelector('.wt-figure'), element.querySelector('.wt-beam')];
      const setters = layers.map(layer => ({
        x: gsap.quickTo(layer, 'x', { duration: .5 }),
        y: gsap.quickTo(layer, 'y', { duration: .5 }),
      }));
      function move(x: number, y: number) {
        setters.forEach((set, i) => { set.x(x * (i + 1) * 8); set.y(y * (i + 1) * 6); });
      }
      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        move((event.clientX - rect.left) / rect.width - .5, (event.clientY - rect.top) / rect.height - .5);
      };
      const reset = () => move(0, 0);
      element.addEventListener('pointermove', onMove);
      element.addEventListener('pointerleave', reset);
      return () => {
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', reset);
      };
    }, element);

    return () => { observer.disconnect(); media.revert(); };
  }, [paused]);

  return <>
    <HeroSEO /><SchemaHome />
    <HeroSurface sectionRef={section} running={inView && motion && !paused} paused={paused} onPause={() => setPaused(value => !value)} />
  </>;
}
