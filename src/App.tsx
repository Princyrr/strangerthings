import { Hero } from './components/Hero';
import { About } from './components/About';
import { Characters } from './components/Characters';
import { Seasons } from './components/Seasons';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Hero />
      <About />
      <Characters />
      <Seasons />
      <Footer />
    </div>
  );
}

export default App;
