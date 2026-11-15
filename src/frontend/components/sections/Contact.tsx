import { site, whatsappUrl } from '../../../data/site';
import ContactForm from '../common/ContactForm';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';

export default function Contact() {
  return <section id="contacto" tabIndex={-1} aria-labelledby="contact-title" className="section-space border-y border-line bg-surface/50">
    <div className="page-container">
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal><p className="eyebrow">04 / Empecemos una conversación</p><h2 id="contact-title" className="section-title mt-4">El siguiente paso<br /><span className="text-accent">empieza contigo.</span></h2><p className="mt-6 max-w-md text-sm leading-relaxed text-muted">¿Una idea de software, un equipo que necesita atención o información que quieres recuperar? Cuéntanos tu caso y definamos juntos cómo avanzar.</p>
          <address className="mt-8 grid gap-5 not-italic">
            <a href={whatsappUrl('Hola, quisiera información sobre sus servicios.')} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-panel text-accent"><Icon name="chat" /></span><span><span className="block text-[11px] text-muted">WhatsApp</span><span className="mt-1 block text-sm font-medium group-hover:text-accent">{site.phoneLabel}</span></span></a>
            <a href={`mailto:${site.email}`} className="group flex items-start gap-4 rounded"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-panel text-accent"><Icon name="mail" /></span><span className="min-w-0"><span className="block text-[11px] text-muted">Correo electrónico</span><span className="mt-1 block break-all text-sm font-medium group-hover:text-accent">{site.email}</span></span></a>
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-panel text-accent"><Icon name="pin" /></span><span><span className="block text-[11px] text-muted">Encuéntranos en {site.location}</span><span className="mt-1 block max-w-xs text-sm font-medium leading-relaxed group-hover:text-accent">{site.address}</span></span></a>
          </address>
        </Reveal>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
      <div className="mt-12 overflow-hidden rounded-xl border border-line bg-panel"><iframe src={site.mapEmbed} title="Ubicación de Technological World en La Paz, Bolivia" width="1200" height="240" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-60 w-full border-0" /><div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs"><span className="text-muted">{site.location}</span><a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded font-medium hover:text-accent">Ver ubicación en Google Maps <Icon name="external" className="h-3.5 w-3.5" /></a></div></div>
    </div>
  </section>;
}
