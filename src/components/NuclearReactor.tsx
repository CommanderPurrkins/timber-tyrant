import { useEffect, useState } from 'react';
import { harvestPlutonium, get_radiation } from '../utils/main'

import "../styles/NuclearReactor.css"

export function NuclearReactor({ enable }: { enable: boolean })
{
  const [nukeBar, setNukeBar] = useState(0);

  useEffect(() => 
  {
    const timer = setInterval(() => 
    {
      setNukeBar(get_radiation());
    }, 1000);
  
    return () => clearInterval(timer);
  }, [harvestPlutonium]);

  return (
    <>
        <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
            <div className="nuclear-panel">
              <div className='nuke-zone'>
                <h3 className='nuke-text'>Mult:</h3>
                <progress className='nuke-bar' max="100" value={nukeBar} />
                <h3 className='nuke-text'>X{nukeBar}</h3>
              </div>
              <div className="reactor-core"> 
                <div className="reactor-building" />
                <div className="reactor-control-rods" />
              </div>
              <button onClick={harvestPlutonium} className="harvest-plutonium" />
            </div>
        </div>
    </>
  )
}

export default NuclearReactor