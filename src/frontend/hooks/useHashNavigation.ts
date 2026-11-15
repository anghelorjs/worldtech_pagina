import { useEffect } from 'react';

export function useHashNavigation() {
  useEffect(() => {
    let observer: MutationObserver | undefined;
    const navigate = () => {
      observer?.disconnect();
      let id: string;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      if (!id) return;
      const findTarget = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        if (target.matches('section, main')) target.focus({ preventScroll: true });
        return true;
      };
      if (!findTarget()) {
        observer = new MutationObserver(() => { if (findTarget()) observer?.disconnect(); });
        observer.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true });
      }
    };
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => { observer?.disconnect(); window.removeEventListener('hashchange', navigate); };
  }, []);
}
