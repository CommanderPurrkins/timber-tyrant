import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/press-start-2p'
import './index.css'

import Header from './components/Header'
import { Main } from './components/Main'
import { GoldenLog } from './components/GoldenLog'
import { TreePanel } from './components/TreePanel'
import { LumberJackPanel } from './components/LumberJackPanel'
import { UpgadePanel } from './components/UpgadePanel'
import { NuclearReactor } from './components/NuclearReactor'
import { ReactorControls } from './components/ReactorControls'
import Footer from './components/Footer'

import AOS from 'aos'
import 'aos/dist/aos.css'

const App = () => 
{
  const [panels, setPanels] = useState<boolean[]>(Array(5).fill(false));

  function InitPanels(i: number)
  {
    const newPanels = Array(panels.length).fill(false);
    newPanels[i] = true;

    setPanels(newPanels);
  }

  useEffect(() => 
  {
    AOS.init({
      duration: 1500, 
      once: false,     
    });
  }, []);

 return (
    <StrictMode>
      <Header />
        <Main>
          {/* TREE PANEL */}
          <GoldenLog enable={panels[0]} />
          <TreePanel enable={panels[0]} />
          <LumberJackPanel enable={panels[0]} />
          {/* NUCLEAR REACTOR PANEL */}
          <NuclearReactor enable={panels[3]} />
          <ReactorControls enable={panels[3]} />
          {/* UPGRADE PANEL */}
          <UpgadePanel currentPanel={(val) => InitPanels(val)} />
        </Main>
      <Footer />
    </StrictMode>
  );
};


createRoot(document.getElementById('root')!).render(<App />)