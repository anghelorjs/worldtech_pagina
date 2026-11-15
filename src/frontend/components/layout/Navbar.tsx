import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../../data/site';
import Brand from '../common/Brand';
import Button from '../common/Button';
import Icon from '../common/Icon';
import ThemeToggle from '../common/ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const media = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    media.addEventListener('change', closeOnDesktop);
    return () => { document.removeEventListener('keydown', closeOnEscape); document.removeEventListener('pointerdown', closeOutside); media.removeEventListener('change', closeOnDesktop); };
  }, [open]);

  return <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-xl">
    <div className="page-container flex h-20 items-center justify-between gap-4">
      <Brand />
      <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
        {navigation.filter(link => link.href !== '#contacto').map(link => <a key={link.href} href={link.href} className="nav-link">{link.label}</a>)}
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <Button href="#contacto" className="hidden !min-h-10 !px-4 !py-2 !text-xs sm:inline-flex">Hablemos <Icon name="arrow" className="h-4 w-4" /></Button>
        <button ref={toggleRef} type="button" className="icon-button lg:hidden" aria-controls="mobile-navigation" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </div>
    <nav id="mobile-navigation" aria-label="Navegación móvil" hidden={!open} className="border-t border-line bg-canvas lg:hidden" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggleRef.current) setOpen(false); }}>
      <div className="page-container grid gap-1 py-4">{navigation.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-surface hover:text-accent">{link.label}</a>)}</div>
    </nav>
  </header>;
}
