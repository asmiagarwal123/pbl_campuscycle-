import { verifyToken } from '../utils/auth.js';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [type, token] = header.split(' ');
    if (type !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'Missing auth token' });
    }

    const payload = verifyToken(token);
    const user = await User.findById(payload.uid).lean();
    if (!user) return res.status(401).json({ error: 'Invalid auth token' });

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid auth token' });
  }
}

export function requireRole(...roles) {
  return function roleMiddleware(req, res, next) {
    if (!req.user) return res.status(401).json({ error: 'Missing auth' });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    return next();
  };
}

