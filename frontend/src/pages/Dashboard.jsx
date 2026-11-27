import { useEffect, useState } from 'react';
import { request } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  async function load() {
    try { const data = await request('/habits'); setHabits(data.habits); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);

  async function addHabit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await request('/habits', { method:'POST', body:JSON.stringify({ title, description }) }); setTitle(''); setDescription(''); await load(); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function complete(id) {
    setError('');
    try { await request(`/habits/${id}/checkins`, { method:'POST', body:JSON.stringify({ date:today }) }); await load(); }
    catch (e) { setError(e.message); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this habit and its check-ins?')) return;
    try { await request(`/habits/${id}`, { method:'DELETE' }); await load(); }
    catch (e) { setError(e.message); }
  }

  return <section>
    <div className="welcome"><div><p className="eyebrow">YOUR DAILY SPACE</p><h1>Hello, {user?.name?.split(' ')[0]} 👋</h1><p className="muted">A little progress every day adds up.</p></div><div className="date-pill">{today}</div></div>
    <div className="stats"><article className="stat"><span>Active habits</span><strong>{habits.filter(h=>h.active).length}</strong></article><article className="stat"><span>Today's check-ins</span><strong>{habits.filter(h=>h.doneToday).length}</strong></article><article className="stat"><span>Focus</span><strong>One day</strong></article></div>
    <div className="grid">
      <form className="panel add-form" onSubmit={addHabit}><h2>Add a habit</h2><label>Habit name<input required maxLength="80" placeholder="e.g. Read 10 pages" value={title} onChange={e=>setTitle(e.target.value)} /></label><label>Short description<textarea maxLength="300" placeholder="Why is this important to you?" value={description} onChange={e=>setDescription(e.target.value)} /></label><button className="primary" disabled={busy}>{busy ? 'Adding…' : '+ Add habit'}</button></form>
      <div className="habit-area"><div className="section-head"><h2>Your habits</h2><span className="muted">{habits.length} total</span></div>
        {error && <p className="error">{error}</p>}
        {habits.length === 0 ? <div className="empty panel"><div>🌿</div><h3>Your habit list starts here</h3><p className="muted">Add one small habit to get started.</p></div> : habits.map(h => <HabitCard key={h._id} habit={h} onComplete={complete} onDelete={remove} today={today} />)}
      </div>
    </div>
  </section>;
}

function HabitCard({ habit, onComplete, onDelete, today }) {
  const [done, setDone] = useState(false);\n  const [streak, setStreak] = useState({ currentStreak: 0, longestStreak: 0 });
  useEffect(() => {
    request(`/habits/${habit._id}/checkins`).then(d=>{setDone(d.checkIns.some(c=>c.date===today));setStreak({currentStreak:d.currentStreak,longestStreak:d.longestStreak});}).catch(()=>{});
  }, [habit._id, today]);
  return <article className="panel habit-card"><div className="habit-icon">✦</div><div className="habit-info"><h3>{habit.title}</h3><p className="muted">{habit.description || 'Keep showing up for yourself.'}</p><span className="tag">{habit.frequency}</span> <span className="tag">🔥 {streak.currentStreak} day streak · best {streak.longestStreak}</span></div><div className="habit-actions"><button className={done?'done':'primary small'} disabled={done} onClick={()=>onComplete(habit._id)}>{done?'✓ Done today':'Check in'}</button><button className="delete" onClick={()=>onDelete(habit._id)}>Delete</button></div></article>;
}
