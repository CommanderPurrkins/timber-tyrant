import { useRef } from 'react'

function Factory({ id, status, Upgrade, Activate, NextProcess, PreviousProcess }: 
{ id: number; status: string;
Upgrade: (id: number) => void; 
Activate: (id: number) => void;
NextProcess: (id: number) => void;
PreviousProcess: (id: number) => void; }) 
{
    const factoryPanel = useRef(0);

    function NextPanel() { factoryPanel.current += 1; }
    function PreviousPanel() { factoryPanel.current -= 1; }

    return (
    <div className="factory-base">
        <div className={`factory-${id}`} style={{"display": factoryPanel.current == 0 ? "block" : "none"} as React.CSSProperties}>
            <button onClick={NextPanel} className="factory-options-button" />
            <button onClick={() => Upgrade(id)} className="factory-upgrade-button" />
            <button onClick={() => Activate(id)} className="factory-activate-button" />
            <h3 className="factory-status">{status}</h3>
        </div>
        <div className={`factory-production-${id}`} style={{"display": factoryPanel.current == 1 ? "block" : "none"} as React.CSSProperties}>
            <button onClick={PreviousPanel} className="factory-back-to-base-button" />
            <button onClick={NextPanel} className="factory-production-button" />
            <div className={`factory-left-slot-${id}`} />
            <div className={`factory-right-slot-${id}`} />
        </div>
        <div className="factory-process-selector" style={{"display": factoryPanel.current == 2 ? "block" : "none"} as React.CSSProperties}>
            <button onClick={PreviousPanel} className="factory-back-to-production-button" />
            <button onClick={() => NextProcess(id)} className="factory-next-process-button" />
            <button onClick={() => PreviousProcess(id)} className="factory-previous-process-button" />
            <div className={`factory-left-process-slot-${id}`} />
            <div className={`factory-right-process-slot-${id}`} />
        </div>
    </div>
  );
}

export function Factories({ enable }: { enable: boolean })
{
  return (
    <>
        <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
            <div className="factories-container">

            </div>
        </div>
    </>
  );
}

export default Factories