import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { makeAccessToken, makeRefreshToken } from '../utils/tokens.js';

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
  if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
  const normalizedEmail = email.toLowerCase().trim();
  if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: 'Email already registered' });
  const role = process.env.ADMIN_EMAIL?.toLowerCase() === normalizedEmail ? 'admin' : 'user';
  const user = await User.create({ name, email: normalizedEmail, password: await bcrypt.hash(password, 12), role });
  const refreshToken = makeRefreshToken(user);
  user.refreshToken = refreshToken;
  await user.save();
  res.status(201).json({ user: publicUser(user), accessToken: makeAccessToken(user), refreshToken });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password || '', user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  const refreshToken = makeRefreshToken(user);
  user.refreshToken = refreshToken;
  await user.save();
  res.json({ user: publicUser(user), accessToken: makeAccessToken(user), refreshToken });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });
  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(payload.sub);
    if (!user || user.refreshToken !== refreshToken) return res.status(401).json({ message: 'Refresh token revoked' });
    res.json({ accessToken: makeAccessToken(user) });
  } catch {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
}

export async function logout(req, res) {
  const { refreshToken } = req.body;
  if (refreshToken) await User.updateOne({ _id: req.user._id, refreshToken }, { $set: { refreshToken: null } });
  res.json({ message: 'Logged out successfully' });
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}
