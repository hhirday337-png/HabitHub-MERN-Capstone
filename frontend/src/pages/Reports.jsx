import { useEffect, useState } from 'react';
import { request } from '../api';

export default function Reports() {
  const [period, setPeriod] = useState('week');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { request(`/reports/summary?period=${period}`).then(setData).catch(e=>setError(e.message)); }, [period]);
  return <section><p className="eyebrow">YOUR PROGRESS</p><h1>Progress reports</h1><div className="tabs"><button className={period==='week'?'selected':''} onClick={()=>setPeriod('week')}>Last 7 days</button><button className={period==='month'?'selected':''} onClick={()=>setPeriod('month')}>This month</button></div>
    {error && <p className="error">{error}</p>}
    {data && <><div className="stats"><article className="stat"><span>Active habits</span><strong>{data.activeHabits}</strong></article><article className="stat"><span>Completions</span><strong>{data.completions}</strong></article><article className="stat"><span>Habits completed</span><strong>{data.habitsWithCompletions}</strong></article></div><div className="panel report"><h2>Daily activity</h2>{data.byDay.length===0?<p className="muted">No check-ins in this period yet. Your first check-in starts the report.</p>:data.byDay.map(d=><div className="bar-row" key={d._id}><span>{d._id}</span><div className="bar-track"><div className="bar" style={{width:`${Math.min(d.completions*20,100)}%`}} /></div><b>{d.completions}</b></div>)}</div></>}
  </section>;
}
