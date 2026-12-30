/////////////////////////////////////////////////////////////////////////////
//   _____ _           _                 _____                      _      //
//  |_   _(_)_ __ ___ | |__   ___ _ __  |_   _|   _ _ __ __ _ _ __ | |_    //
//    | | | | '_ ` _ \| '_ \ / _ \ '__|   | || | | | '__/ _` | '_ \| __|   //
//    | | | | | | | | | |_) |  __/ |      | || |_| | | | (_| | | | | |_    //
//    |_| |_|_| |_| |_|_.__/ \___|_|      |_| \__, |_|  \__,_|_| |_|\__|   //
//                                          |___/                          //
/////////////////////////////////////////////////////////////////////////////

import toast from 'react-hot-toast';

type Tree = 
{
    base_logs: number;
    tree_life: number;
    chop_bonus: number;
    sprite: string;
    tree_synergy: string;
}

let default_tree: Tree = {base_logs: 1, tree_life: 100, chop_bonus: 2, sprite: "/trees/default-tree.svg", tree_synergy: "none"};
let normal_tree: Tree = {base_logs: 1, tree_life: 100, chop_bonus: 3, sprite: "/trees/normal-tree.svg", tree_synergy: "none"};
let oak_tree: Tree = {base_logs: 2, tree_life: 100, chop_bonus: 5, sprite: "/trees/oak-tree.svg", tree_synergy: "none"};
let pine_tree: Tree = {base_logs: 2, tree_life: 100, chop_bonus: 10, sprite: "/trees/pine-tree.svg", tree_synergy: "none"};
let bottle_tree: Tree = {base_logs: 3, tree_life: 100, chop_bonus: 25, sprite: "/trees/bottle-tree.svg", tree_synergy: "none"}; 
let bonsai_tree: Tree = {base_logs: 5, tree_life: 100, chop_bonus: 30, sprite: "/trees/bonsai-tree.svg", tree_synergy: "none"}; 
let nuke_tree: Tree = {base_logs: 5, tree_life: 100, chop_bonus: 50, sprite: "/trees/nuke-tree.svg", tree_synergy: "radioactivity"}; 
let money_tree: Tree = {base_logs: 5, tree_life: 100, chop_bonus: 50, sprite: "/trees/money-tree.svg", tree_synergy: "interests"}; 

let bread_tree: Tree = {base_logs: 3, tree_life: 100, chop_bonus: 25, sprite: "/trees/bread-tree.svg", tree_synergy: "gluten"};
let christmas_tree: Tree = {base_logs: 10, tree_life: 100, chop_bonus: 100, sprite: "/trees/christmas-tree.svg", tree_synergy: "christmas"};

let actual_tree: Tree = default_tree;

export let progressbar_max: number = 100;

type stock = {};
type ETF = {};
type cripto = {};

type Portfolio = 
{
    stocks: stock[];
    ETFs: ETF[];
    criptos: cripto[];
}

let level: number = 0;
let money: number = 0;
let portfolio: Portfolio;
let portfolio_yield: number = 0;

let logs: number = 0;
let production: number = 0;
let mult: number = 1;
let chop_boost: number = 1;
let debuff: number = 1;
let attack: number = 1;
let radiation: number = 1;
let chlorophyll: number = 1;
let evolution: number = 10;

// Cost = BaseCost X (GrowFactor)^Amount
let grow_factor = 1.15;
// Factor of init cost & production x new producer
let production_factor = 5;
let cost_factor = 7.5;

const clickAudio = new Audio('/sounds/click.mp3');
clickAudio.volume = 0.75;
const buyAudio = new Audio('/sounds/buy.mp3');
buyAudio.volume = 0.25;
const clickGolden = new Audio('/sounds/golden.mp3');
clickGolden.volume = 0.75;
const plutonium = new Audio('/sounds/plutonium.mp3');
plutonium.volume = 0.5;
const alarm = new Audio('/sounds/alarm.mp3');
alarm.volume = 0.5;

let max_life: number = actual_tree.tree_life;

type Producer = {
    income: number;
    boost: number;
    base_cost: number;
    cost: number;
    amount: number;
    generation: number;
}

// ===================== PRODUCERS GENERATIONS ====================== //
// G0 = Axe, lumberjacks, beavers, 
// G1 = wood chippers, wood processors, excavators, tree starters
// G2 = super lasers, fractal machines, time machines
// G3 = sad poems, treeworms, fake lumberjacks, crazy birds
// G4 = ovnis, quarks, super novas, black holes
// G5 = shells, frameworks, ais
// G6 = rams, cpus, gpus, npus
// =================================================================== //

type UpgradeType = "Production" | "Mult" | "Attack" | "Misc";

type Upgrade = {
    cost: number;
    factor: number;
    type: UpgradeType;
}

export let all_producers: Producer[] = [];
export let all_upgrades: Upgrade[] = [];

interface Data 
{
    name: string,
    axes: number,
    lumberjacks: number,
    beavers: number,
    wood_chippers: number,
    wood_processors: number,
    excavators: number,
    tree_starters: number,
    super_lasers: number,
    fractal_machines: number,
    time_machines: number,
    sad_poems: number,
    treeworms: number,
    fake_lumberjacks: number,
    crazy_birds: number,
    ovnis: number,
    quarks: number,
    super_novas: number,
    black_holes: number,
    shells: number,
    frameworks: number,
    ais: number,
    rams: number,
    cpus: number,
    gpus: number,
    npus: number,
}

function update_production()
{
    let click_production: number = Math.pow(Math.pow(Math.pow(((actual_tree.base_logs * chop_boost) * mult), chlorophyll), radiation), evolution) / debuff;
    let producers_production: number = 0;

    all_producers.forEach(producer => 
    {
        producers_production += producer.amount * Math.pow(Math.pow((producer.income * producer.boost), chlorophyll), evolution);
    });

    production = (producers_production + click_production);
}

export function update_production_chart(): Data[] {
  return [{
    name: "Producers", 
    axes: all_producers[0].amount * Math.pow(Math.pow(all_producers[0].income * all_producers[0].boost, chlorophyll), evolution),
    lumberjacks: all_producers[1].amount * Math.pow(Math.pow(all_producers[1].income * all_producers[1].boost, chlorophyll), evolution),
    beavers: all_producers[2].amount * Math.pow(Math.pow(all_producers[2].income * all_producers[2].boost, chlorophyll), evolution),
    wood_chippers: all_producers[3].amount * Math.pow(Math.pow(all_producers[3].income * all_producers[3].boost, chlorophyll), evolution),
    wood_processors: all_producers[4].amount * Math.pow(Math.pow(all_producers[4].income * all_producers[4].boost, chlorophyll), evolution),
    excavators: all_producers[5].amount * Math.pow(Math.pow(all_producers[5].income * all_producers[5].boost, chlorophyll), evolution),
    tree_starters: all_producers[6].amount * Math.pow(Math.pow(all_producers[6].income * all_producers[6].boost, chlorophyll), evolution),
    super_lasers: all_producers[7].amount * Math.pow(Math.pow(all_producers[7].income * all_producers[7].boost, chlorophyll), evolution),
    fractal_machines: all_producers[8].amount * Math.pow(Math.pow(all_producers[8].income * all_producers[8].boost, chlorophyll), evolution),
    time_machines: all_producers[9].amount * Math.pow(Math.pow(all_producers[9].income * all_producers[9].boost, chlorophyll), evolution),
    sad_poems: all_producers[10].amount * Math.pow(Math.pow(all_producers[10].income * all_producers[10].boost, chlorophyll), evolution),
    treeworms: all_producers[11].amount * Math.pow(Math.pow(all_producers[11].income * all_producers[11].boost, chlorophyll), evolution),
    fake_lumberjacks: all_producers[12].amount * Math.pow(Math.pow(all_producers[12].income * all_producers[12].boost, chlorophyll), evolution),
    crazy_birds: all_producers[13].amount * Math.pow(Math.pow(all_producers[13].income * all_producers[13].boost, chlorophyll), evolution),
    ovnis: all_producers[14].amount * Math.pow(Math.pow(all_producers[14].income * all_producers[14].boost, chlorophyll), evolution),
    quarks: all_producers[15].amount * Math.pow(Math.pow(all_producers[15].income * all_producers[15].boost, chlorophyll), evolution),
    super_novas: all_producers[16].amount * Math.pow(Math.pow(all_producers[16].income * all_producers[16].boost, chlorophyll), evolution),
    black_holes: all_producers[17].amount * Math.pow(Math.pow(all_producers[17].income * all_producers[17].boost, chlorophyll), evolution),
    shells: all_producers[18].amount * Math.pow(Math.pow(all_producers[18].income * all_producers[18].boost, chlorophyll), evolution),
    frameworks: all_producers[19].amount * Math.pow(Math.pow(all_producers[19].income * all_producers[19].boost, chlorophyll), evolution),
    ais: all_producers[20].amount * Math.pow(Math.pow(all_producers[20].income * all_producers[20].boost, chlorophyll), evolution),
    rams: all_producers[21].amount * Math.pow(Math.pow(all_producers[21].income * all_producers[21].boost, chlorophyll), evolution),
    cpus: all_producers[22].amount * Math.pow(Math.pow(all_producers[22].income * all_producers[22].boost, chlorophyll), evolution),
    gpus: all_producers[23].amount * Math.pow(Math.pow(all_producers[23].income * all_producers[23].boost, chlorophyll), evolution),
    npus: all_producers[24].amount * Math.pow(Math.pow(all_producers[24].income * all_producers[24].boost, chlorophyll), evolution),
  }];
}

function init_producer(i: number)
{
    let init_income: number = 1;
    let init_cost: number = 15;
    let generation: number = 0;

    for (let index = 0; index < i; index++) 
    {
        if (index === 3 || index === 7 || index === 10 || index === 14 || index === 18 || index === 21)
        {
            generation += 1;
        }

        init_cost += init_cost * cost_factor * generation;

       let producer: Producer;
       producer = {
        income: init_income * production_factor,
        boost: 1,
        base_cost: init_cost * cost_factor,
        cost: init_cost * cost_factor,
        amount: 0,
        generation: generation
        };

        init_income = producer.income;
        init_cost = producer.base_cost;

       all_producers.push(producer);  
    }

    update_production();
}

function init_upgrader()
{
    all_upgrades = [
        // TREE
        {
            cost: 1000,
            factor: 2,
            type: "Mult"
        },
        {
            cost: 10000,
            factor: 3,
            type: "Mult"
        },
        // AXE
        {
            cost: all_producers[0].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        {
            cost: all_producers[0].base_cost * 10,
            factor: 3,
            type: "Production"
        },
        {
            cost: all_producers[0].base_cost * 15,
            factor: 5,
            type: "Production"
        },
        // LUMBERJACKS
        {
            cost: all_producers[1].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // BEAVERS
        {
            cost: all_producers[2].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // WOOD CHIPPER
        // WOOD PROCESSORS
        {
            cost: all_producers[3].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // EXCAVATORS
        {
            cost: all_producers[5].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // TREE STARTERS
        {
            cost: all_producers[6].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // SUPER LASERS
        {
            cost: all_producers[7].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        // FRACTAL MACHINES
        {
            cost: all_producers[8].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        {
            cost: all_producers[8].base_cost * 10,
            factor: 3,
            type: "Production"
        },
        // TIME MACHINES
        {
            cost: all_producers[9].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        {
            cost: all_producers[9].base_cost * 10,
            factor: 3,
            type: "Production"
        },
        {
            cost: all_producers[9].base_cost * 15,
            factor: 5,
            type: "Production"
        },
        // SAD POEMS    
        {
            cost: all_producers[10].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        {
            cost: all_producers[10].base_cost * 10,
            factor: 3,
            type: "Production"
        },
        {
            cost: all_producers[10].base_cost * 15,
            factor: 5,
            type: "Production"
        },
        // TREEWORMS
        {
            cost: all_producers[11].base_cost * 5,
            factor: 2,
            type: "Production"
        },
        {
            cost: all_producers[11].base_cost * 10,
            factor: 3,
            type: "Production"
        },
        {
            cost: all_producers[11].base_cost * 15,
            factor: 5,
            type: "Production"
        }
    ]
}

init_producer(25);
init_upgrader();

export function buy_producer(i: number, quantity: number = 1): boolean 
{
    const producer = all_producers[i];
    const r = grow_factor; 

    // cost = currentCost * (r^k - 1) / (r - 1)
    const currentCost = producer.base_cost * Math.pow(r, producer.amount);
    const totalCost = currentCost * ((Math.pow(r, quantity) - 1) / (r - 1));

    if (logs >= totalCost) 
    {
        logs -= totalCost;

        buyAudio.currentTime = 0;
        buyAudio.play().catch(() => {});

        producer.amount += quantity;
        producer.cost = producer.base_cost * Math.pow(r, producer.amount);

        update_production();
        return true;
    }

  return false;
}

function trigger_producers()
{
    all_producers.forEach(producer => 
    {
        logs += producer.amount * Math.pow(Math.pow((producer.income * producer.boost), chlorophyll), evolution);
    });
}

setInterval(() => {
  trigger_producers();
}, 1000);

let is_golden_tree: boolean = false;
let fever_time: number = 10000;

export function golden_log() 
{
    const random_effect: number = Math.random();

    clickGolden.currentTime = 0;
    clickGolden.play().catch(() => {});

    switch (true) 
    {
        case random_effect >= 0.95: 
        {
            const god_attack = attack * production - attack;
            attack += god_attack;
            toast.success('Infinity Power (15s)! 🔥');

            setTimeout(() => {
                attack -= god_attack;
                toast('Infinity Power finish ⏳');
            }, 15000);
            break;
        }

        case random_effect >= 0.85:
            logs += 777 * production;
            toast.success('777 x logs');
        break;

        case random_effect >= 0.75:
            logs += 77 * production;
            toast.success('77 x logs');
        break;

        case random_effect >= 0.65:
            logs += 7 * production;
            toast.success('7 x logs');
        break;

        case random_effect >= 0.5:
            apply_attack_buff(777, fever_time);
            toast.success('777 x click (10s)');
        break;

        case random_effect >= 0.35:
            apply_attack_buff(77, fever_time);
            toast.success('77 x click (10s)');
        break;

        case random_effect >= 0.2:
            apply_attack_buff(7, fever_time);
            toast.success('7 x click (10s)');
        break;

        default:
            toast.error('( ദ്ദി ˙ᗜ˙ ) Nothing');
        break;
    }
}

function apply_attack_buff(amount: number, durationMs: number) 
{
  attack += amount;
  is_golden_tree = true;

  setTimeout(() => {
    attack -= amount; 
    is_golden_tree = false; 
  }, durationMs);
}


export function buy_upgrader(i: number): boolean
{
    if (i < 0 || i >= all_upgrades.length) return false;

    const upgrade = all_upgrades[i];

    if (logs < upgrade.cost) return false;

    logs -= upgrade.cost;

    buyAudio.currentTime = 0;
    buyAudio.play().catch(() => {});

    switch (i)
    {
        // TREE GLOBAL UPGRADES
        case 0:
        case 1:
            attack += upgrade.factor;
            break;

        // AXE (TREE ALSO AFFECTED)
        case 2:
            all_producers[0].boost += upgrade.factor;
            document.documentElement.style.setProperty('--producer-0-sprite', `url('/ui/saws-button.png')`);
            attack += upgrade.factor;
            break;
        case 3:
            document.documentElement.style.setProperty('--cursor-sprite', `url('/icons/chainsaw.png')`);
            document.documentElement.style.setProperty('--producer-0-sprite', `url('/ui/chainsaw-button.png')`);
            all_producers[0].boost += upgrade.factor;
            attack += upgrade.factor;
            break;
        case 4:
            document.documentElement.style.setProperty('--cursor-sprite', `url('/icons/guitar.png')`);
            document.documentElement.style.setProperty('--producer-0-sprite', `url('/ui/guitars-button.png')`);
            all_producers[0].boost += upgrade.factor;
            attack += upgrade.factor;
            break;

        // LUMBERJACKS
        case 5:
            all_producers[1].boost += upgrade.factor;
            document.documentElement.style.setProperty('--producer-1-sprite', `url('/ui/cyberjack-button.png')`);
            break;

        // BEAVERS
        case 6:
            all_producers[2].boost += upgrade.factor;
            break;

        // WOOD CHIPPER / WOOD PROCESSORS
        case 7:
            all_producers[3].boost += upgrade.factor;
            all_producers[4].boost += upgrade.factor;
            break;

        // EXCAVATORS
        case 8:
            all_producers[5].boost += upgrade.factor;
            break;

        // TREE STARTERS
        case 9:
            all_producers[6].boost += upgrade.factor;
            break;

        // SUPER LASERS
        case 10:
            all_producers[7].boost += upgrade.factor;
            break;

        // FRACTAL MACHINES
        case 11:
        case 12:
            all_producers[8].boost += upgrade.factor;
            break;

        // TIME MACHINES
        case 13:
        case 14:
        case 15:
            all_producers[9].boost += upgrade.factor;
            document.documentElement.style.setProperty('--producer-9-sprite', `url('/ui/super-time-machines-button.png')`);
            break;

        // SAD POEMS
        case 16:
        case 17:
        case 18:
            all_producers[10].boost += upgrade.factor;
            break;

        // TREEWORMS
        case 19:
        case 20:
        case 21:
            all_producers[11].boost += upgrade.factor;
            document.documentElement.style.setProperty('--producer-11-sprite', `url('/ui/crazyworms-button.png')`);
            break;

        default:
            break;
    }

    update_production();

    return true;
}

function isHallowen(date: Date = new Date()): boolean 
{
  const month = date.getMonth();
  const day = date.getDate();

  return month === 9 && day === 31;
}

function isChristmas(date: Date = new Date()): boolean 
{
  const month = date.getMonth();
  const day = date.getDate();

  return month === 11 && day >= 24 && day <= 31;
}

export function chop_tree()
{
    logs += Math.pow(Math.pow(Math.pow(((actual_tree.base_logs * chop_boost) * mult), chlorophyll), radiation), evolution) / debuff;

    clickAudio.currentTime = 0;
    clickAudio.play().catch(() => {});

    if(actual_tree.tree_life <= 0)
    {
        actual_tree.tree_life = max_life;
        
        switch (actual_tree.tree_synergy) 
        {
            case "radioactivity":
                logs += production * actual_tree.chop_bonus * radiation;
            break;

            case "interests":
                logs += production * Math.pow((1 + actual_tree.chop_bonus), portfolio_yield);
            break;

            case "gluten":
                logs += production * actual_tree.chop_bonus + (actual_tree.chop_bonus * level);
            break;

            case "christmas":
                if (isChristmas()) logs += production * actual_tree.chop_bonus * 365;
                else logs += production * actual_tree.chop_bonus;
            break;
        
            default:
                logs += production * actual_tree.chop_bonus;
            break;
        }
    }
    else
    {
        actual_tree.tree_life -= attack;
    }
}

export function get_logs(): number 
{
  return logs;
}

export function format(num: number): string
{
    if (num < 1000) return Math.floor(num).toString();

    const suffixes = [
  "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No",
  "Dc", "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod", 
  "Vg", "Uvg", "Dvg", "Tvg", "Qavg", "Qivg", "Sxvg", "Spvg", "Ocvg", "Novg", 
  "Tg", "Utg", "Dtg", "Ttg", "Qatg", "Qitg", "Sxtg", "Sptg", "Octg", "Notg", 
  "Qag", "Uqag", "Dqag", "Tqag", "Qaqag", "Qiqag", "Sxqag", "Spqag", "Ocqag", "Noqag", 
  "Sg", "Usg", "Dsg", "Tsg", "Qasg", "Qisg", "Sxsg", "Spsg", "Ocsg", "Nosg", 
  "Stg", "Ustg", "Dstg", "Tstg", "Qastg", "Qistg", "Sxstg", "Spstg", "Ocstg", "Nostg", 
  "Otg", "Uotg", "Dotg", "Totg", "Qaotg", "Qiotg", "Sxotg", "Spotg", "Ocotg", "Nootg", 
  "Ntg", "Untg", "Dntg", "Tntg", "Qantg", "Qintg", "Sxntg", "Spntg", "Ocntg", "Nontg", 
  "Qig", "Uqig", "Dqig", "Tqig", "Qaqig", "Qiqig", "Sxqig", "Spqig", "Ocqig", "Noqig"]; 

   // No more suffixes after 10e300 (Noqig) beacuese infinity in JavaScript is 10e308.

  
    const i = Math.floor(Math.log10(num) / 3);

    if (i >= suffixes.length)  return num.toExponential(2);

    const formattedNumber = (num / Math.pow(1000, i)).toFixed(2);

    return `${formattedNumber} ${suffixes[i]}`;
}

export function set_mult(mult_amount: number, progressbar_max_amount: number)
{
    mult = mult_amount;
    progressbar_max = progressbar_max_amount;
}

export function get_mult(): number
{
    return mult;
}


export function get_production(): number
{
    return production;
}

export function get_life(): number
{
    return actual_tree.tree_life;
}

export function get_tree(): boolean
{
    return is_golden_tree;
}

export function get_radiation(): number
{
    return radiation;
}

export interface ReactorInputs 
{
  rodValue: number;
  pumpValue: number;
  powerValue: number;
}

export interface ReactorState 
{
  temperature: number;
  pressure: number;
  power: number;
  radiation: number;
  pump: number;
  breed: number;
}

let plutoniumReady: boolean = false;

export function calculateReactorStep( currentState: ReactorState, inputs: ReactorInputs): ReactorState 
{ 
    const { rodValue, pumpValue, powerValue } = inputs; 
    const { temperature, pressure, breed } = currentState;

    const controlRodValue = 35 - (rodValue / 20);  // 30vh MIN - 35 MAXvh
    document.documentElement.style.setProperty('--control-rod-value', `${controlRodValue}vh`);

    // 1. RADIATION
    const baseRad = rodValue * 1.2;
    const dopplerEffect = 1 - Math.min(0.15, (temperature / 1000) * 0.15);
    const voidBonus = (temperature > 400 && pumpValue < 40) ? ((temperature - 400) / 10) * ((40 - pumpValue) / 10) : 0;
    const newRadiation = Math.max(0, (baseRad * dopplerEffect) + voidBonus);

    // 2. TEMPERATURE
    const heatGenerated = (Math.pow(rodValue, 1.2) * 15) / (pumpValue + 5);
    const cooling = pumpValue * 1.5;
    const newTemp = Math.min(1200, Math.max(25, temperature + (heatGenerated - cooling) * 0.05));


    if (newTemp >= 1000)
    {
        alarm.play().catch(() => {});
    }

    // 3. PRESSURE
    const targetPressure = (newTemp * 0.15) - (pumpValue * 0.4);
    const newPres = Math.min(150, Math.max(0, pressure + (targetPressure - pressure) * 0.1));

    // 4. POWER
    const newPower = Math.min(100, Math.max(0, (newPres / 100) * (powerValue * 2)));

    // 5. BREED
    let newBreed = breed;
    if (newTemp < 900 && newRadiation > 10) 
    {
        newBreed = Math.min(100, breed + (newRadiation * 0.002)); 

        if(newBreed === 100 && plutoniumReady === false)
        {
            toast("The Plutonium is ready !!!", {icon: "☢️",});
            plutoniumReady = true;
            newBreed = 0;
        }
    }
    else if (newTemp >= 900) 
    {
        newBreed = Math.max(0, breed - 0.1); 
    } 
    else 
    {
        newBreed = Math.max(0, breed - 0.01);
    }

    return {temperature: newTemp, pressure: newPres, power: newPower, radiation: newRadiation, pump: pumpValue, breed: newBreed};
}

export function harvestPlutonium()
{
    if(plutoniumReady)
    {
        radiation += 1;

        toast.success("Nuclear Power Improved !!!");

        plutonium.currentTime = 0;
        plutonium.play().catch(() => {});

        plutoniumReady = false;
    }
    else
    {
        toast.error("Insuficient plutonium");
    }
}
