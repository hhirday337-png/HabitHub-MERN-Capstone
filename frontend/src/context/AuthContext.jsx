import { createContext, useContext, useState } from 'react';
import { request } from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });

  async function authenticate(mode, form) {
    const data = await request(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(form) });
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  }

  async function logout() {
    const refreshToken = localStorage.getItem('refreshToken');
    try { await request('/auth/logout', { method: 'POST', body: JSON.stringify({ refreshToken }) }); } catch {}
    ['accessToken', 'refreshToken', 'user'].forEach((key) => localStorage.removeItem(key));
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, authenticate, logout }}>{children}</AuthContext.Provider>;
}
