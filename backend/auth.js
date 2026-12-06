import crypto from 'crypto';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'pisun4ik';
export const activeTokens = new Set();

export function login(password) {
  if (password !== ADMIN_PASSWORD) return null;
  const token = crypto.randomBytes(32).toString('hex');
  activeTokens.add(token);
  return token;
}

export function logout(token) {
  activeTokens.delete(token);
}

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ') || !activeTokens.has(auth.slice(7))) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }
  next();
}