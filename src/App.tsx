import { ThemeProvider } from './frontend/context/ThemeContext';
import Header from './frontend/components/layout/Header';
import Hero from './frontend/components/sections/Hero';
import SeparadorWaveInvertido from './frontend/components/common/SeparadorWaveInvertido';
import SeparadorWaveAzul from './frontend/components/common/SeparadorWaveAzul';
import SeparadorWaveNegro from './frontend/components/common/SeparadorWaveNegro';
import SEO from './frontend/components/common/SEO';

import About from './frontend/components/sections/About';
import Services from './frontend/components/sections/Services';
import Productos from './frontend/components/sections/Productos';
import Contact from './frontend/components/sections/Contact';
import Footer from './frontend/components/layout/Footer';

function App() {
  return (
    <ThemeProvider>
      <SEO />
      <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-white">
        <Header />
        <main>
          <Hero /> 
          
          <div className="relative">
            <SeparadorWaveInvertido/>
          </div>
          
          <About />
          
          <div className="relative">
            <SeparadorWaveAzul />
          </div>
          
          <Services />
          <Productos />
          
          <div className="relative">
            <SeparadorWaveNegro />
          </div>
          
          <Contact />
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;