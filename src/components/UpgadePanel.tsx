import { useState, useEffect } from 'react';
import { TreeUpgrades } from '../components/TreeUpgrades'

import "../styles/UpgadePanel.css"
import LeafUpgrades from './LeafUpgrades';
import Factories from './Factories';

export function UpgadePanel({ currentPanel }: { currentPanel: (val: number) => void })
{
  const [isFlipped, setIsFlipped] = useState(false);
  const [panels, setPanels] = useState<boolean[]>(Array(5).fill(false));

  useEffect(() => 
  {
    InitPanels(0);
  }, []);

  function LayerChanger()
  { 
    setIsFlipped(!(isFlipped));
  }

  function InitPanels(i: number)
  {
    const newPanels = Array(panels.length).fill(false);
    newPanels[i] = true;
    currentPanel(i);

    setPanels(newPanels);
  }

  function LogProduction()
  {
    InitPanels(0);
  }

  function LeafProduction()
  {
    InitPanels(1);
  }

  function MoneyProduction()
  {
    InitPanels(2);
  }

  function NuclearReactor()
  {
    InitPanels(3);
  }

  function StockMarket()
  {
    InitPanels(4);
  }

  function House()
  {
    InitPanels(5);
  }

  return (
    <>
      <div className="upgrade-container">
        <div className="productions-buttons">
          <div className="layer-changer">
            <label className="switch">
              <input onClick={LayerChanger} type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>
          <div className="buttons-layers" style={{"--flip-rotation": isFlipped  ? "180deg" : "0deg"} as React.CSSProperties}>
              <div className="productions-buttons-layer-1">
                <button onClick={LogProduction} className="production-button production-button-1" />
                <button onClick={LeafProduction} className="production-button production-button-2" />
                <button onClick={MoneyProduction} className="production-button production-button-3" />
              </div>
              <div className="productions-buttons-layer-2">
                <button onClick={NuclearReactor} className="production-button production-button-4" />
                <button onClick={StockMarket} className="production-button production-button-5" />
                <button onClick={House} className="production-button production-button-6" />
              </div>
          </div>
        </div>
        
        <TreeUpgrades enable={panels[0]} />
        <LeafUpgrades enable={panels[1]} />
        <Factories enable={panels[2]} />
      
      </div>
    </>
  )
}

export default UpgadePanel