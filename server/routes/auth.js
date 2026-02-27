import express from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { isValidStudentEmail, signToken } from '../utils/auth.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = express.Router();

function defaultNameForRole(role, email) {
  if (role === 'ngo') return 'Sunshine Foundation';
  if (role === 'admin') return 'Admin Operator';
  const local = String(email || 'student').split('@')[0] || 'Student';
  return `${local.charAt(0).toUpperCase()}${local.slice(1)} Student`;
}

router.post('/register', async (req, res) => {
  const { email, role, password, name } = req.body || {};
  if (!email || !role || !password) {
    return res.status(400).json({ error: 'email, role, password required' });
  }
  if (!['student', 'ngo', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  const emailLower = String(email).toLowerCase();
  if (role === 'student' && !isValidStudentEmail(emailLower)) {
    return res.status(403).json({
      error:
        'Access Denied. Please use a valid university (.edu or .edu.in) email address.',
    });
  }

  const existing = await User.findOne({ email: emailLower, role }).lean();
  if (existing) return res.status(409).json({ error: 'User already exists' });

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({
    id: `u_${role}_${Date.now()}`,
    role,
    email: emailLower,
    name: name || defaultNameForRole(role, emailLower),
    passwordHash,
    karmaCoins: role === 'student' ? 350 : 0,
    volunteerHours: role === 'student' ? 12 : 0,
    co2Saved: role === 'student' ? 12.5 : 0,
    campusRank: role === 'student' ? 42 : 0,
  });

  const token = signToken({ uid: user._id.toString() });
  return res.status(201).json({
    token,
    user: {
      id: user.id,
      role: user.role,
      email: user.email,
      name: user.name,
      karmaCoins: user.karmaCoins,
      volunteerHours: user.volunteerHours,
      co2Saved: user.co2Saved,
      campusRank: user.campusRank,
    },
  });
});

router.post('/login', async (req, res) => {
  const { email, role, password } = req.body || {};
  if (!email || !role || !password) {
    return res.status(400).json({ error: 'email, role, password required' });
  }
  if (!['student', 'ngo', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }

  const emailLower = String(email).toLowerCase();
  if (role === 'student' && !isValidStudentEmail(emailLower)) {
    return res.status(403).json({
      error:
        'Access Denied. Please use a valid university (.edu or .edu.in) email address.',
    });
  }

  const user = await User.findOne({ email: emailLower, role });
  if (!user) return res.status(404).json({ error: 'User not found. Please register.' });
  if (!user.passwordHash) {
    return res.status(400).json({ error: 'User has no password set. Please register again.' });
  }

  const ok = await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = signToken({ uid: user._id.toString() });
  res.json({
    token,
    user: {
      id: user.id,
      role: user.role,
      email: user.email,
      name: user.name,
      karmaCoins: user.karmaCoins,
      volunteerHours: user.volunteerHours,
      co2Saved: user.co2Saved,
      campusRank: user.campusRank,
    },
  });
});

router.get('/me', requireAuth, async (req, res) => {
  const u = req.user;
  res.json({
    user: {
      id: u.id,
      role: u.role,
      email: u.email,
      name: u.name,
      karmaCoins: u.karmaCoins,
      volunteerHours: u.volunteerHours,
      co2Saved: u.co2Saved,
      campusRank: u.campusRank,
    },
  });
});

export default router;

