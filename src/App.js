import { Hero } from './components/Hero';
import { TopBar } from './components/TopBar';
import { Glance } from './components/Glance';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { Toolkit } from './components/Toolkit';
import { Contact } from './components/Contact';

function App() {
  return (
    <>
      <Hero />
      <TopBar />
      <Glance />
      <main>
        <Work />
        <Experience />
        <Toolkit />
      </main>
      <Contact />
    </>
  );
}

export default App;
