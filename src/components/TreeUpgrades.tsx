import { buy_producer, buy_upgrader, format, all_producers, get_logs, all_upgrades } from '../utils/main'
import { useState, useEffect } from 'react';

import "../styles/TreeUpgrades.css"

function UpgaderItem({ id, Buy }: { id: number; Buy: (id: number) => void }) 
{
  return (
    <div className={`upgrade upgrade-${id}`}>
      <button  onClick={() => Buy(id)} className={`upgrade-button upgrade-button-${id}`} />
    </div>
  );
}

function ProducerItem({ id, amount, cost, logs, Buy }: { id: number; amount: number; cost: number; logs: number; Buy: (id: number) => void }) 
{
  const canBuy = logs >= cost;

  return (
    <div className={`producer producer-${id}`}>
      <div className="producer-section">
         <button onClick={() => Buy(id)} className={`producer-button producer-button-${id}`} />
         <h5 className={`buy-btn ${canBuy ? 'can-buy' : 'cannot-buy'}`}>Cost: {format(cost)}</h5>
      </div>
      <div className="producer-amount">
        <h3 className={`amount-${id}`}>{amount}</h3>
      </div>
    </div>
  );
}

export function TreeUpgrades({ enable }: { enable: boolean })
{
    const [amount, setAmount] = useState<number[]>(Array(25).fill(0));
    const [cost, setCost] = useState<number[]>(Array(25).fill(0));
    const [logs, setLogs] = useState(0);
    
    const [unlockedUpgrades, setUnlockedUpgrades] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);
    const [upgradeCost, setUpgradeCost] = useState<number[]>(Array(22).fill(0));

    useEffect(() => {
        InitCosts();
        InitUpgrades();
    }, []);

    useEffect(() => {
      const timer = setInterval(() => {
        setLogs(get_logs());
      }, 1000);
      return () => clearInterval(timer);
    }, []);

    function InitCosts()
    {
        let newCost = [...cost]

        for (let index = 0; index < all_producers.length; index++) 
        {
            newCost[index] = all_producers[index].cost;
            setCost(newCost);
        }
    }

    function InitUpgrades()
    {
        let newCost = [...upgradeCost]

        for (let index = 0; index < all_upgrades.length; index++)
        {
            newCost[index] = all_upgrades[index].cost;
            setUpgradeCost(newCost);
        }
    }

    function BuyUpgrade(index: number)
    {
        const isBuy: boolean = buy_upgrader(index);

        if (isBuy)
        {
            setUnlockedUpgrades((prev) => prev.filter((id) => id !== index));
        }
    }

    function BuyProducer(index: number)
    {
        const isBuy: boolean = buy_producer(index);

        if (isBuy) 
        {
            let newAmount = [...amount]
            newAmount[index] += 1;
            setAmount(newAmount);

            let newCost = [...cost]
            newCost[index] = all_producers[index].cost;
            setCost(newCost);
        }
    }

  return (
    <>
      <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
         <div className="upgrades-panel">
          {unlockedUpgrades.map((upgradeId) => (
            <UpgaderItem key={upgradeId} id={upgradeId} Buy={BuyUpgrade} />
          ))}
        </div>
        <div className="producers-panel">
          <ProducerItem id={0} amount={amount[0]} cost={cost[0]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={1} amount={amount[1]} cost={cost[1]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={2} amount={amount[2]} cost={cost[2]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={3} amount={amount[3]} cost={cost[3]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={4} amount={amount[4]} cost={cost[4]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={5} amount={amount[5]} cost={cost[5]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={6} amount={amount[6]} cost={cost[6]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={7} amount={amount[7]} cost={cost[7]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={8} amount={amount[8]} cost={cost[8]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={9} amount={amount[9]} cost={cost[9]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={10} amount={amount[10]} cost={cost[10]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={11} amount={amount[11]} cost={cost[11]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={12} amount={amount[12]} cost={cost[12]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={13} amount={amount[13]} cost={cost[13]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={14} amount={amount[14]} cost={cost[14]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={15} amount={amount[15]} cost={cost[15]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={16} amount={amount[16]} cost={cost[16]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={17} amount={amount[17]} cost={cost[17]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={18} amount={amount[18]} cost={cost[18]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={19} amount={amount[19]} cost={cost[19]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={20} amount={amount[20]} cost={cost[20]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={21} amount={amount[21]} cost={cost[21]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={22} amount={amount[22]} cost={cost[22]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={23} amount={amount[23]} cost={cost[23]} logs={logs} Buy={BuyProducer} />
          <ProducerItem id={24} amount={amount[24]} cost={cost[24]} logs={logs} Buy={BuyProducer} />
        </div>
      </div>
    </>
  )
}

export default TreeUpgrades