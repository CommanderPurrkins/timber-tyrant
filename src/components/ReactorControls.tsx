import { useState, useEffect, useRef } from 'react';
import { format, calculateReactorStep } from '../utils/main';
import { Toaster } from 'react-hot-toast';

import "../styles/ReactorControls.css"

function ReactorPanel({ tittle, units, type, hasControl, neddleValue, rodValue, setRodValue }: { tittle: string; units: string; type: string; hasControl: boolean; neddleValue: number; rodValue: number | null; setRodValue: ((id: number) => void) | null }) 
{
    function GaugeFormat(n: number) 
    {
        const ANGLE_RANGE = 250;
        const START_ANGLE = -25;

        function toDegrees(val: number, max: number)
        {
            const percentage = Math.min(1, Math.max(0, val / max));
            return (percentage * ANGLE_RANGE) + START_ANGLE;
        };

        switch (type) 
        {
            case "temperature":
            // 0°C - 1000°C
            return toDegrees(n, 1000);

            case "pressure":
            // 0 bar - 150 bar
            return toDegrees(n, 150);

            case "power":
            case "pump":
            case "breed":
            // 0% - 100% 
            return toDegrees(n, 100);

            case "radiation":
            // 0 Sv - 120 Sv
            return toDegrees(n, 120);

            default:
            return toDegrees(n, 100);
        }
    }

  return (
    <div className="reactor-controls-panel">
        <div className="control-panel-tittle">
            <h2>{tittle}</h2>
        </div>
        <div className="reactor-controls">
            <div className="gauge-container">
                <span className={`${type}-gauge`} />
                <span className="temperature-needle" style={{ transform: `rotate(${GaugeFormat(neddleValue)}deg)` } as React.CSSProperties} />
                <span className="min-value"> Min </span>
                <span className="max-value"> Max </span>
                <span className="temperature-value"> {format(neddleValue)}{units}</span>
            </div>
            <div style={{"display": hasControl  ? "block" : "none"} as React.CSSProperties}>
                <div className="reactor-rod-control">
                    <input type="range" min="0" max="100" value={rodValue ?? 0} className="rod-slider" onChange={(val) => {setRodValue?.(Number(val.target.value))}} 
                                                          style={{"transform": type === "temperature" ? "none" : "rotate(180deg)"} as React.CSSProperties} />    
                </div>
                <div className="reactor-slider-value">
                    <h4>{rodValue}%</h4>
                </div>
            </div>
        </div>
    </div>
  );
}

export function ReactorControls({ enable }: { enable: boolean })
{
    const [rodValue, setRodValue] = useState(0);    
    const [powerValue, setPowerValue] = useState(0); 
    const [pumpValue, setPumpValue] = useState(0);  

    const enableReactor = useRef(true);
    const [reactor, setReactor] = useState({temperature: 25,pressure: 0,power: 0,radiation: 0,pump: 0,breed: 0});

    useEffect(() => 
    {
        if (!enableReactor) return;
        const timer = setInterval(() => 
        {
            setReactor(prev => calculateReactorStep(prev, { rodValue, pumpValue, powerValue }));
        }, 100);

        return () => clearInterval(timer);
    }, [enableReactor, rodValue, pumpValue, powerValue]);

    return (
    <>
        <Toaster position="top-center" reverseOrder={false} />
        <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
            <div className="central-control-panel">
                <ReactorPanel tittle={"Reactor Pressure"} units={" bar"} type={"pressure"} hasControl={false} neddleValue={reactor.pressure} rodValue={null} setRodValue={null} />
                <ReactorPanel tittle={"Radiation"} units={" Sv"} type={"radiation"} hasControl={false} neddleValue={reactor.radiation} rodValue={null} setRodValue={null} />
                <ReactorPanel tittle={"Breed"} units={"%"} type={"breed"} hasControl={false} neddleValue={reactor.breed} rodValue={null} setRodValue={null} />
                <ReactorPanel tittle={"Reactor Rod"} units={" ºC"} type={"temperature"} hasControl={true} neddleValue={reactor.temperature} rodValue={rodValue} setRodValue={setRodValue} />
                <ReactorPanel tittle={"Turbine Production"} units={"%"} type={"electricity"} hasControl={true} neddleValue={reactor.power} rodValue={powerValue} setRodValue={setPowerValue} />
                <ReactorPanel tittle={"Pump Flow"} units={"%"} type={"pump"} hasControl={true} neddleValue={reactor.pump} rodValue={pumpValue} setRodValue={setPumpValue} /> 
            </div>
        </div>
    </>
  )
}

export default ReactorControls

