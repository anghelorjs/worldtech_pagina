import { navigation, site, socialLinks } from '../../../data/site';
import { servicios } from '../../../data/servicios';
import Brand from '../common/Brand';
import Icon from '../common/Icon';

export default function Footer() {
  return <footer className="bg-canvas py-12">
    <div className="page-container">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.3fr_1fr]">
        <div><Brand /><p className="mt-5 max-w-xs text-xs leading-relaxed text-muted">Software, información y equipos.<br />Tecnología con propósito, desde Bolivia.</p></div>
        <nav aria-label="Navegación del pie de página"><h2 className="mb-4 text-xs font-semibold">Explora</h2><ul className="grid gap-3">{navigation.map(link => <li key={link.href}><a href={link.href} className="rounded text-xs text-muted hover:text-accent">{link.label}</a></li>)}</ul></nav>
        <nav aria-label="Servicios del pie de página"><h2 className="mb-4 text-xs font-semibold">Especialidades</h2><ul className="grid gap-3">{servicios.map(service => <li key={service.id}><a href={`#${service.id}`} className="rounded text-xs text-muted hover:text-accent">{service.label}</a></li>)}</ul></nav>
        <div><h2 className="mb-4 text-xs font-semibold">Conecta</h2><ul className="grid gap-3">{socialLinks.map(social => <li key={social.name}><a href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded text-xs text-muted hover:text-accent">{social.name}<Icon name="external" className="h-3 w-3" /></a></li>)}</ul></div>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[11px] text-muted sm:flex-row"><p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p><a href="#inicio" className="inline-flex w-fit items-center gap-2 rounded hover:text-accent">Volver al inicio <span aria-hidden="true">↑</span></a></div>
    </div>
  </footer>;
}
