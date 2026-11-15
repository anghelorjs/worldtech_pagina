import { lazy, Suspense } from 'react';
import { ThemeProvider } from './frontend/context/ThemeContext';
import Header from './frontend/components/layout/Header';
import Footer from './frontend/components/layout/Footer';
import Hero from './frontend/components/sections/Hero';
import Clients from './frontend/components/sections/Clients';
import Services from './frontend/components/sections/Services';
import About from './frontend/components/sections/About';
import { useHashNavigation } from './frontend/hooks/useHashNavigation';

const Products = lazy(() => import('./frontend/components/sections/Products'));
const Contact = lazy(() => import('./frontend/components/sections/Contact'));

function SectionLoading() {
  return <div className="page-container py-20" role="status"><p className="text-sm text-muted">Cargando contenido…</p></div>;
}

export default function App() {
  useHashNavigation();
  return <ThemeProvider>
    <a href="#contenido" className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-canvas focus:not-sr-only">Saltar al contenido</a>
    <Header />
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <Clients />
      <Services />
      <Suspense fallback={<SectionLoading />}><Products /></Suspense>
      <About />
      <Suspense fallback={<SectionLoading />}><Contact /></Suspense>
    </main>
    <Footer />
  </ThemeProvider>;
}
