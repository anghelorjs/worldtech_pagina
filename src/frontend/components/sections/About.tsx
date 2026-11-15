import teamImage from '../../assets/images/profile-central.webp';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import SocialCard from '../common/SocialCard';

const steps = [
  { number: '01', title: 'Escuchamos tu necesidad', text: 'Entendemos el contexto, el problema y lo que esperas resolver.' },
  { number: '02', title: 'Definimos el camino', text: 'Acordamos el alcance, los próximos pasos y una propuesta clara.' },
  { number: '03', title: 'Trabajamos contigo', text: 'Mantenemos la comunicación durante el desarrollo o la atención de tu caso.' },
];

export default function About() {
  return (
    <section
      id="sobre-nosotros"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="section-space"
    >
      <div className="page-container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
          <Reveal variant="zoom" className="mx-auto w-full max-w-md lg:max-w-none">
            <img
              src={teamImage}
              alt="Integrantes del equipo reunidos frente al letrero de la Universidad Mayor de San Andrés"
              width={847}
              height={912}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl border border-line shadow-soft sm:rounded-3xl"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">03 / Conoce World Tech</p>
            <h2 id="about-title" className="section-title mt-4">
              Tecnología cercana.<br />Visión de futuro.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Somos Technological World Bolivia. Reunimos desarrollo de software,
              informática forense, recuperación de datos y servicio técnico para
              ayudarte a dar el siguiente paso con confianza.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Creemos en las soluciones que se entienden, en la comunicación directa
              y en el cuidado de cada proyecto y dispositivo que llega a nuestras manos.
            </p>
            <Button href="#contacto" variant="secondary" className="mt-7">
              Conversemos <Icon name="arrow" />
            </Button>
            <SocialCard />
          </Reveal>
        </div>

        <Reveal className="mt-14 border-t border-line pt-8 sm:mt-16">
          <ol className="grid gap-7 md:grid-cols-3 md:gap-8">
            {steps.map(step => (
              <li key={step.number}>
                <span className="font-mono text-xs text-accent">{step.number}</span>
                <h3 className="mt-3 text-base font-medium tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
            <Icon name="shield" className="h-4 w-4 shrink-0 text-accent" />
            Tu información se trata con confidencialidad. Describe tu caso sin
            compartir contraseñas ni archivos sensibles.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
