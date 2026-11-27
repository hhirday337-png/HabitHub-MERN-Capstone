import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { authenticate } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await authenticate(mode, form); navigate(location.state?.from || '/'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="auth-wrap"><form className="panel auth" onSubmit={submit}>
    <div className="logo">🌱</div><h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
    <p className="muted">Build small habits. Celebrate steady progress.</p>
    {isRegister && <label>Your name<input required maxLength="60" value={form.name} onChange={e => setForm({...form, name:e.target.value})} /></label>}
    <label>Email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} /></label>
    <label>Password<input required minLength="8" type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} /></label>
    {error && <p className="error">{error}</p>}
    <button className="primary" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
    <p className="muted">{isRegister ? 'Already have an account?' : 'New to HabitHub?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Sign up'}</Link></p>
  </form></div>;
}
