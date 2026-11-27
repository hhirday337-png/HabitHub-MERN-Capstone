import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  async function leave() { await logout(); navigate('/login'); }
  return <div className="shell">
    <header className="topbar"><Link className="brand" to="/">🌱 HabitHub</Link>
      <nav><Link to="/">Dashboard</Link><Link to="/reports">Reports</Link>{user?.role === 'admin' && <Link to="/admin">Admin</Link>}</nav>
      <button className="ghost" onClick={leave}>Log out</button>
    </header>
    <main>{children}</main>
  </div>;
}
