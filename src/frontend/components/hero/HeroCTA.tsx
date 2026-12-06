/** @jsxRuntime automatic */
interface HeroCTAProps {
  link: { href: string; label: string };
  primary?: boolean;
}

export function HeroCTA({ link, primary = false }: HeroCTAProps) {
  return <a className={primary ? 'wt-cta wt-primary' : 'wt-cta wt-secondary'} href={link.href}>
    {link.label}
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={primary ? 'M4 12h15m-6-6 6 6-6 6' : 'M6 18 18 6M7 6h11v11'} />
    </svg>
  </a>;
}
