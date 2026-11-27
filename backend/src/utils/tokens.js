import jwt from 'jsonwebtoken';

export const makeAccessToken = (user) => jwt.sign(
  { sub: user._id.toString(), role: user.role },
  process.env.JWT_ACCESS_SECRET,
  { expiresIn: '15m' }
);

export const makeRefreshToken = (user) => jwt.sign(
  { sub: user._id.toString(), tokenType: 'refresh' },
  process.env.JWT_REFRESH_SECRET,
  { expiresIn: '7d' }
);
