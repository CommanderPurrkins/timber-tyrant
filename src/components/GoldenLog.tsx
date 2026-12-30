import { Toaster } from 'react-hot-toast';
import { golden_log } from '../utils/main'
import { useState, useEffect } from 'react';
import '../styles/GoldenLog.css';

interface GoldenLogEntity 
{
  id: string;
  x: number; 
  y: number; 
}

export function GoldenLog({ enable }: { enable: boolean }) 
{
  const [logs, setLogs] = useState<GoldenLogEntity[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      // 10% //
      if (Math.random() < 0.1 && logs.length < 3)  spawnLog();
    }, 5000);

    return () => clearInterval(timer);
  }, [logs]);

  const spawnLog = () => {
    const newLog: GoldenLogEntity = {
      id: crypto.randomUUID(), 
      x: Math.floor(Math.random() * 80) + 5, 
      y: Math.floor(Math.random() * 80) + 5,
    };

    setLogs((prev) => [...prev, newLog]);

    setTimeout(() => {
      removeLog(newLog.id);
    }, 10000);
  };

  const removeLog = (id: string) => {
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  const handleLogClick = (e: React.MouseEvent, log: GoldenLogEntity) => {
    e.stopPropagation();
    golden_log();
    removeLog(log.id);
  };

  return (
    <>
       <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
          <Toaster position="top-center" reverseOrder={false} />

          <div className="golden-logs-container">
          {logs.map((log) => (
              <button
              key={log.id}
              onClick={(e) => handleLogClick(e, log)}
              className="golden-log-button golden-log-appear"
              style={{
                  '--x': `${log.x}vw`,
                  '--y': `${log.y}vh`,
              } as React.CSSProperties}
              />
          ))}
          </div>
       </div>
    </>
  );
}