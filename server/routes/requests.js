import express from 'express';
import { Request } from '../models/Request.js';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/', async (_req, res) => {
  const requests = await Request.find({}).sort({ createdAt: -1 }).lean();
  res.json({ requests });
});

router.post('/', requireAuth, requireRole('student'), async (req, res) => {
  const { title } = req.body || {};
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title required' });
  }

  const r = await Request.create({
    id: `req_${Date.now()}`,
    userId: req.user.id,
    userName: req.user.name,
    title,
    status: 'OPEN',
    timestamp: Date.now(),
  });

  res.status(201).json({ request: r.toObject() });
});

export default router;

