import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { update_production_chart, format } from '../utils/main'
import { useState, useEffect } from 'react';

import timmy from '../assets/images/timmy.png'
import "../styles/LumberJackPanel.css"

const textboxes: string[] = Array.from(
  { length: 28 },
  (_, index) => new URL(`../assets/images/textbox/${index}.png`, import.meta.url).href
);

const formatYAxisTick = (value: number) => format(value).replace(/\s+/g, '');

export function LumberJackPanel({ enable }: { enable: boolean })
{
  const [chartData, setChartData] = useState(() => update_production_chart());
  const [textbox, setTextbox] = useState<string>(textboxes[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setChartData(update_production_chart());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * textboxes.length);
      setTextbox(textboxes[randomIndex]);
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="lumberjack-panel" style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>

        <div className="lumberjack-zone">
          <img src={timmy} className='timmy' />
          <img src={textbox} className='textbox' />
        </div>

        <div className="production-chart">
          <ResponsiveContainer width="100%" height="100%">  
            <BarChart data={chartData} margin={{ top: 15, right: 15, left: 25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="producer-chart__grid" />
              <XAxis dataKey="name" dy={5} />
              <YAxis dx={-5} width={75} tickFormatter={(value: number) => formatYAxisTick(value)} style={{margin: 10}} tick={{fontSize: 10}}/>
              <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} position={{ y: -250  , x: -500 }} itemSorter={() => 0} formatter={(value: any) => format(Number(value ?? 0))}/>
              <Legend layout='vertical' position='right' wrapperStyle={{ paddingLeft: "0.5rem"}} itemSorter={() => 0} />
              
              <Bar name="axes" dataKey="axes" fill="#ff595e" radius={[6, 6, 0, 0]} />
              <Bar name="lumberjacks"  dataKey="lumberjacks" fill="#ff595e" radius={[6, 6, 0, 0]} />
              <Bar name="beavers"  dataKey="beavers" fill="#ff595e" radius={[6, 6, 0, 0]} />
              <Bar name="wood chippers"  dataKey="wood_chippers" fill="#ffca3a" radius={[6, 6, 0, 0]} />
              <Bar name="wood processors"  dataKey="wood_processors" fill="#ffca3a" radius={[6, 6, 0, 0]} />
              <Bar name="excavators"  dataKey="excavators" fill="#ffca3a" radius={[6, 6, 0, 0]} />
              <Bar name="tree starters"  dataKey="tree_starters" fill="#ffca3a" radius={[6, 6, 0, 0]} />
              <Bar name="super lasers"  dataKey="super_lasers" fill="#8ac926" radius={[6, 6, 0, 0]} />
              <Bar name="fractal machines"  dataKey="fractal_machines" fill="#8ac926" radius={[6, 6, 0, 0]} />
              <Bar name="time machines"  dataKey="time_machines" fill="#8ac926" radius={[6, 6, 0, 0]} />
              <Bar name="sad poems"  dataKey="sad_poems" fill="#6a4c93" radius={[6, 6, 0, 0]} />
              <Bar name="treeworms"  dataKey="treeworms" fill="#6a4c93" radius={[6, 6, 0, 0]} />
              <Bar name="fake lumberjacks"  dataKey="fake_lumberjacks" fill="#6a4c93" radius={[6, 6, 0, 0]} />
              <Bar name="crazy_birds"  dataKey="crazy_birds" fill="#6a4c93" radius={[6, 6, 0, 0]} />
              <Bar name="ovnis"  dataKey="ovnis" fill="#1982c4" radius={[6, 6, 0, 0]} />
              <Bar name="quarks"  dataKey="quarks" fill="#1982c4" radius={[6, 6, 0, 0]} />
              <Bar name="super_novas"  dataKey="super_novas" fill="#1982c4" radius={[6, 6, 0, 0]} />
              <Bar name="black_holes"  dataKey="black_holes" fill="#1982c4" radius={[6, 6, 0, 0]} />
              <Bar name="shells"  dataKey="shells" fill="#f48c06" radius={[6, 6, 0, 0]} />
              <Bar name="frameworks"  dataKey="frameworks" fill="#f48c06" radius={[6, 6, 0, 0]} />
              <Bar name="ais"  dataKey="ais" fill="#f48c06" radius={[6, 6, 0, 0]} />
              <Bar name="rams"  dataKey="rams" fill="#493548" radius={[6, 6, 0, 0]} />
              <Bar name="cpus"  dataKey="cpus" fill="#493548" radius={[6, 6, 0, 0]} />
              <Bar name="gpus"  dataKey="gpus" fill="#493548" radius={[6, 6, 0, 0]} />
              <Bar name="npus"  dataKey="npus" fill="#493548" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  )
}

export default LumberJackPanel