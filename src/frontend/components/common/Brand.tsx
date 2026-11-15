import { site } from '../../../data/site';
import logoLight from '../../assets/images/logo-light.webp';
import logoDark from '../../assets/images/logo-dark.webp';

export default function Brand() {
  return <a href="#inicio" className="inline-flex shrink-0 items-center gap-2.5 rounded-lg" aria-label={`${site.name}, ir al inicio`}>
    <span className="relative block h-10 w-10 overflow-hidden sm:h-11 sm:w-14" aria-hidden="true">
      <img src={logoDark} width="56" height="44" alt="" className="h-full w-full object-contain dark:hidden" />
      <img src={logoLight} width="56" height="44" alt="" className="hidden h-full w-full object-contain dark:block" />
    </span>
    <span className="leading-none"><span className="block text-base font-bold tracking-tight sm:text-lg">WORLD<span className="text-accent">TECH</span></span><span className="mt-1.5 hidden text-[9px] font-medium uppercase tracking-[0.23em] text-muted sm:block">Technological World Bolivia</span></span>
  </a>;
}
