import { productos, type Producto } from '../../../data/productos';
import Container from '../common/Container';

function TarjetaProducto({ producto }: { producto: Producto }) {
  return (
    <article id={producto.id} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900">
      <div className="relative bg-slate-100 dark:bg-slate-800">
        <img src={producto.imagen} alt={producto.textoAlternativo} width="1300" height="800" loading="lazy" className="block w-full" />
        {producto.demo && <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-950">Demo</span>}
      </div>
      <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
        <h3 className="text-2xl font-bold tracking-tight">{producto.nombre}</h3>
        <p className="my-3 text-slate-600 dark:text-slate-300">{producto.descripcion}</p>
        <ul className="mb-7 space-y-2">
          {producto.caracteristicas.map(item => <li key={item}><span aria-hidden="true" className="mr-2 text-teal-700 dark:text-teal-300">✓</span>{item}</li>)}
        </ul>
        <a href={producto.url} target="_blank" rel="noopener noreferrer" className="mt-auto rounded-full bg-indigo-700 px-5 py-3 font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-600">
          {producto.accion} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function Productos() {
  return (
    <section id="productos" aria-labelledby="titulo-productos" className="bg-slate-50 py-20 text-slate-900 dark:bg-black dark:text-white">
      <Container>
        <h2 id="titulo-productos" className="mb-10 text-center text-4xl font-bold tracking-tight md:text-5xl">Productos</h2>
        <div className="grid gap-7 md:grid-cols-2">
          {productos.map(producto => <TarjetaProducto key={producto.id} producto={producto} />)}
        </div>
        <div className="mt-10 text-center">
          <a className="font-semibold text-indigo-800 underline decoration-2 underline-offset-4 dark:text-indigo-300" href="#contacto">Solicitar más información</a>
        </div>
      </Container>
    </section>
  );
}
