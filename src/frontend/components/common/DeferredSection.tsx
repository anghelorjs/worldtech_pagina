import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  id: string;
  children: ReactNode;
  placeholder: string;
}

// Keep an anchor and reserve space while the offscreen section's bundle loads.
export default function DeferredSection({ id, children, placeholder }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(() => location.hash === '#' + id);
  useEffect(() => {
    const element = ref.current;
    if (ready || !element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, { rootMargin: '500px' });
    const onHash = () => { if (location.hash === '#' + id) setReady(true); };
    observer.observe(element);
    window.addEventListener('hashchange', onHash);
    return () => { observer.disconnect(); window.removeEventListener('hashchange', onHash); };
  }, [ready, id]);

  const space = <div aria-hidden="true" className={placeholder} />;
  return <div id={id} ref={ref}>{ready ? <Suspense fallback={space}>{children}</Suspense> : space}</div>;
}
