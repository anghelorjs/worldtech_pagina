import { clientes } from '../../../data/clientes';
import ClientMarquee from '../common/ClientMarquee';
import Reveal from '../common/Reveal';

export default function Clients() {
  if (!clientes.length) return null;
  return <section id="clientes" tabIndex={-1} aria-labelledby="clients-title" className="border-b border-line py-12 sm:py-14">
    <Reveal className="page-container text-center">
      <p className="eyebrow">Conexiones que construyen futuro</p>
      <h2 id="clients-title" className="mt-3 text-xl font-medium tracking-tight sm:text-2xl">Empresas que confían en nosotros</h2>
    </Reveal>
    <Reveal variant="fade" delay={100}><ClientMarquee items={clientes} /></Reveal>
  </section>;
}
