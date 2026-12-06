import { ThemeProvider } from './frontend/context/ThemeContext';
import Header from './frontend/components/layout/Header';
import Hero from './frontend/components/sections/Hero';
import SeparadorWaveAzul from './frontend/components/common/SeparadorWaveAzul';
import SeparadorWaveNegro from './frontend/components/common/SeparadorWaveNegro';
import SEO from './frontend/components/common/SEO';

import About from './frontend/components/sections/About';
import { lazy } from 'react';
import DeferredSection from './frontend/components/common/DeferredSection';
import Productos from './frontend/components/sections/Productos';

import Footer from './frontend/components/layout/Footer';

const Services = lazy(() => import('./frontend/components/sections/Services'));
const Contact = lazy(() => import('./frontend/components/sections/Contact'));

function App() {
  return (
    <ThemeProvider>
      <SEO />
      <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-white">
        <Header />
        <main>
          <Hero />
          
          <About />
          
          <div className="relative">
            <SeparadorWaveAzul />
          </div>
          
          <DeferredSection id="servicios" placeholder="min-h-[3600px] bg-slate-50 dark:bg-black"><Services /></DeferredSection>
          <Productos />
          
          <div className="relative">
            <SeparadorWaveNegro />
          </div>
          
          <DeferredSection id="contacto" placeholder="min-h-[1600px] bg-[#e7eff8] dark:bg-[#081022]"><Contact /></DeferredSection>
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;