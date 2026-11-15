import Button from '../common/Button';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';

export default function Hero() {
  return (
    <section
      id="inicio"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="hero-section relative isolate overflow-hidden border-b border-line"
    >
      <Reveal stagger={90} className="page-container flex min-h-[520px] flex-col items-center justify-center py-20 text-center sm:min-h-[580px] sm:py-24 lg:min-h-[640px] lg:py-28">
          <p className="eyebrow mb-6">Technological World Bolivia</p>
          <h1
            id="hero-title"
            className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[1.06] tracking-[-0.055em]"
          >
            Tecnología para{' '}
            <span className="block text-accent">seguir avanzando.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
            Desarrollamos software y cuidamos tu información y tus equipos, desde Bolivia.
          </p>
          <div className="mt-9 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-7">
            <Button href="#contacto" className="sm:px-6">
              Hablemos de tu proyecto
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <a
              href="#servicios"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Ver servicios
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
      </Reveal>
    </section>
  );
}
