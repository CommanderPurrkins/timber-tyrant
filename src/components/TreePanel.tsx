import { chop_tree, get_logs, get_production, get_life, format , get_tree, get_mult, set_mult, progressbar_max} from '../utils/main'
import { useState, useEffect, useRef } from 'react';

import heart from '../assets/icons/heart.png' 
import "../styles/TreePanel.css"

export function TreePanel({ enable }: { enable: boolean })
{
  const [logs, setLogs] = useState(0);
  const [production, setProduction] = useState(0);
  const [life, setLife] = useState(0);
  
  const [mult, setMultState] = useState(0);
  const [bar, setBar] = useState(0);
  const [maxBar, setMaxBar] = useState(progressbar_max);
  const [isGolden, setIsGolden] = useState(false);

  const barValueRef = useRef(0);
  const barChangeRef = useRef(0);
  const reductionFactor = useRef(0);

  const barTimer = useRef(5);

  useEffect(() => {
    const timer = setInterval(() => 
    {
      setLogs(get_logs());
      setProduction(get_production());
      setLife(get_life());
      setIsGolden(get_tree());

      if (barTimer.current > 0) 
      {
        setMultState(get_mult());
        setMaxBar(progressbar_max);
        barTimer.current -= 1;
        reductionFactor.current = (barValueRef.current * 0.1)
      } 
      else 
      {
        if (barValueRef.current > 0) 
        {
          barValueRef.current -= reductionFactor.current;
          setBar(barValueRef.current);
        } 
        else 
        {
          const currentMult = get_mult();
          
          if (currentMult > 1) 
          {
            const newMax = Math.max(100, progressbar_max / 2);
            
            set_mult(currentMult - 1, newMax);
            setMultState(currentMult - 1);
            setMaxBar(newMax);

            barValueRef.current = newMax;
            setBar(newMax);
            
            barTimer.current = 3; 
          }
        }
      }
    }, 1000);

    return () => clearInterval(timer); 
  }, []);

  function Click()
  {
    chop_tree();
    setLogs(get_logs());
    setProduction(get_production());
    setLife(get_life());

    barTimer.current = 5;

    barValueRef.current += 1;
    barChangeRef.current = barValueRef.current;
    setBar(barValueRef.current);

    if (barValueRef.current >= progressbar_max) 
    {
      const newMax = progressbar_max * 2;
      set_mult(mult + 1, newMax);
      setMaxBar(newMax);
      reductionFactor.current = (barValueRef.current * 0.1)
    }
  }

  return (
    <>
    <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
      <div className="tree-panel">
        <div className='tree-zone'>
            <h2>LOGS:{format(logs)}</h2>
            <h5>Production:{format(production)} logs/s</h5>
            <button onClick={Click} className={`tree-button ${isGolden ? 'golden-tree' : 'normal-tree'}`} />
            <progress className='life-bar' max="100" value={life} />
            <div className='life-zone'>
                <h2>{life}%</h2>
                <img src={heart} className='heart-img' />
            </div>
            <button className='garden-button' />
        </div>
        <div className='mult-zone'>
          <h3 className='mult-text'>X{mult}</h3>
          <progress className='mult-bar' max={maxBar} value={bar} />
        </div>
      </div>
    </div>
    </>
  )
}

export default TreePanel