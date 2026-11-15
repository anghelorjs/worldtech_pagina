import { productos } from '../../../data/productos';
import type { Producto } from '../../../data/productos';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';

function ProductCard({ producto }: { producto: Producto }) {
  return <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel">
    <div className="relative border-b border-line bg-surface p-5 sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-3"><p className="text-[11px] font-medium text-muted">{producto.categoria}</p>{producto.demo && <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] font-semibold text-accent">Demo</span>}</div>
      <img src={producto.imagen} alt={producto.alt} width="800" height="500" loading="lazy" decoding="async" className="aspect-[8/5] w-full rounded-lg border border-line object-cover shadow-soft" />
    </div>
    <div className="flex flex-1 flex-col p-6 sm:p-8">
      <p className="eyebrow">{producto.marca}</p>
      <h3 className="mt-3 max-w-sm text-2xl font-semibold tracking-tight sm:text-3xl">{producto.nombre}</h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{producto.descripcion}</p>
      <ul className="my-6 grid gap-3">{producto.caracteristicas.map(feature => <li key={feature} className="flex items-start gap-2.5 text-xs text-muted"><Icon name="check" className="h-4 w-4 shrink-0 text-accent" />{feature}</li>)}</ul>
      <div className="mt-auto flex flex-wrap items-center gap-5"><Button href={producto.url} target="_blank" rel="noopener noreferrer">{producto.accion}<Icon name="external" className="h-4 w-4" /><span className="sr-only"> (abre en una nueva pestaña)</span></Button><a href="#contacto" className="rounded text-xs font-medium hover:text-accent">Solicitar información <span className="sr-only">sobre {producto.marca}</span></a></div>
    </div>
  </article>;
}

export default function Products() {
  return <section id="productos" tabIndex={-1} aria-labelledby="products-title" className="section-space border-y border-line bg-surface/50">
    <div className="page-container">
      <Reveal className="mb-12"><p className="eyebrow">02 / Nuestros productos</p><h2 id="products-title" className="section-title mt-4">Ideas que ya<br /><span className="text-accent">se convirtieron en soluciones.</span></h2><p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">Construimos herramientas para necesidades concretas. Explora nuestras plataformas y descubre cómo pueden acompañar a tu negocio.</p></Reveal>
      <div className="grid gap-6 lg:grid-cols-2">{productos.map((producto, index) => <Reveal key={producto.id} variant="zoom" delay={index * 120}><ProductCard producto={producto} /></Reveal>)}</div>
    </div>
  </section>;
}
