"use client";
import { useState } from "react";
import GoalRace from "./GoalRace";
import s from "./GoalRaceDemo.module.scss";
const scenarios = [{label:"En camino",ratio:.72},{label:"Casi",ratio:.94},{label:"Cumplida",ratio:1},{label:"Superada",ratio:1.3}];
export default function GoalRaceDemo({achieved,goal}:{achieved:number;goal:number}) {
 const [selected,setSelected]=useState(-1);
 const [replay,setReplay]=useState(0);
 const amount=selected<0?achieved:Math.round(goal*scenarios[selected].ratio);
 return <div className={s.demo}><div className={s.controls} aria-label="Escenarios de demostración"><span>Modo demo</span><button type="button" aria-pressed={selected<0} onClick={()=>{setSelected(-1);setReplay(n=>n+1)}}>Actual</button>{scenarios.map((item,i)=><button type="button" key={item.label} aria-pressed={selected===i} onClick={()=>{setSelected(i);setReplay(n=>n+1)}}>{Math.round(item.ratio*100)}% · {item.label}</button>)}</div>{selected>=0&&<p className={s.notice}>Simulación · Bs {amount.toLocaleString("en-US")} desembolsados de Bs {goal.toLocaleString("en-US")}. No modifica los indicadores del dashboard.</p>}{goal>0?<GoalRace key={replay} achieved={amount} goal={goal} demoMode={replay > 0}/>:<p className={s.notice}>Meta pendiente de configuración.</p>}</div>;
}
