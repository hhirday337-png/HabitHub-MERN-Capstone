import { useEffect, useState } from 'react';
import { request } from '../api';

export default function Admin() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { request('/admin/overview').then(setData).catch(e=>setError(e.message)); }, []);
  return <section><p className="eyebrow">ADMINISTRATION</p><h1>Admin overview</h1>{error&&<p className="error">{error}</p>}
    {data&&<><div className="stats"><article className="stat"><span>Registered users</span><strong>{data.totals.users}</strong></article><article className="stat"><span>Habits created</span><strong>{data.totals.habits}</strong></article><article className="stat"><span>Total check-ins</span><strong>{data.totals.checkIns}</strong></article></div><div className="panel"><h2>Recent users</h2>{data.recentUsers.map(u=><div className="user-row" key={u._id}><div><b>{u.name}</b><p className="muted">{u.email}</p></div><span className="tag">{u.role}</span></div>)}</div></>}
  </section>;
}
