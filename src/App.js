import { useLayoutEffect } from 'react';
import { portfolio } from './data/portfolio';
import { Hero } from './components/Hero';
import { TopBar } from './components/TopBar';
import { Glance } from './components/Glance';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { Toolkit } from './components/Toolkit';
import { Contact } from './components/Contact';

function App() {
  // Palette and font pairing come from the data file; 'sun' and 'poster' are the stylesheet defaults.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const { palette, font } = portfolio.theme;
    if (palette && palette !== 'sun') root.dataset.pal = palette;
    else delete root.dataset.pal;
    if (font && font !== 'poster') root.dataset.font = font;
    else delete root.dataset.font;
  }, []);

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
