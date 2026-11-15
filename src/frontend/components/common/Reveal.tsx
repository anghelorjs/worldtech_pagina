import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: 'up' | 'zoom' | 'fade';
  delay?: number;
  stagger?: number;
}

type RevealStyle = CSSProperties & { '--reveal-delay': string };

export default function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  stagger = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || element.contains(document.activeElement)) return;

    const items = stagger > 0
      ? Array.from(element.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
      : [];
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-item-delay', `${Math.min(index * stagger, 400)}ms`);
    });

    const show = () => {
      element.classList.remove('reveal-pending');
      observer.disconnect();
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) show();
    }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });
    const handleMotion = () => { if (media.matches) show(); };

    element.classList.add('reveal-pending');
    observer.observe(element);
    media.addEventListener('change', handleMotion);
    element.addEventListener('focusin', show);

    return () => {
      observer.disconnect();
      element.classList.remove('reveal-pending');
      items.forEach(item => item.style.removeProperty('--reveal-item-delay'));
      media.removeEventListener('change', handleMotion);
      element.removeEventListener('focusin', show);
    };
  }, [stagger]);

  const style: RevealStyle = { '--reveal-delay': `${Math.min(Math.max(delay, 0), 400)}ms` };

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-reveal-variant={variant}
      data-reveal-stagger={stagger > 0 || undefined}
      style={style}
    >
      {children}
    </div>
  );
}
