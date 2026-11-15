import { servicios } from '../../../data/servicios';
import securityImage from '../../assets/images/service-bg-2.webp';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';

export default function Services() {
  return (
    <section
      id="servicios"
      tabIndex={-1}
      aria-labelledby="services-title"
      className="section-space"
    >
      <div className="page-container">
        <Reveal className="mb-12 grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">01 / Lo que hacemos</p>
            <h2 id="services-title" className="section-title mt-4">
              Tecnología que resuelve.<br />
              <span className="text-muted">Personas que acompañan.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
              Del primer desarrollo al cuidado de tu información. Encuentra el apoyo
              que necesitas en un solo equipo.
            </p>
          </div>
          <img
            src={securityImage}
            alt="Seguridad de la información: computadora portátil con representaciones de protección digital"
            width={735}
            height={491}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-2xl border border-line object-cover shadow-soft"
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {servicios.map((servicio, index) => (
            <Reveal key={servicio.id} delay={(index % 2) * 100}>
              <article
                id={servicio.id}
                className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/50 sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon name={servicio.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </div>
                <p className="mb-2 text-xs font-medium text-accent">{servicio.label}</p>
                <h3 className="max-w-sm text-2xl font-semibold tracking-tight">
                  {servicio.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {servicio.description}
                </p>
                <ul className="my-6 grid gap-2.5">
                  {servicio.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs text-muted">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="mt-auto inline-flex w-fit items-center gap-2 rounded text-sm font-medium hover:text-accent"
                >
                  Consultar sobre este servicio
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                  />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
