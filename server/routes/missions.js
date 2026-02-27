import express from 'express';
import { Mission } from '../models/Mission.js';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/', async (_req, res) => {
  const missions = await Mission.find({}).sort({ createdAt: -1 }).lean();
  res.json({ missions });
});

router.post('/', requireAuth, requireRole('ngo'), async (req, res) => {
  const { title, target, ngoName, lat = 0, lng = 0, urgency = 'High' } = req.body || {};
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title required' });
  }
  const numericTarget = Number(target);
  if (Number.isNaN(numericTarget) || numericTarget <= 0) {
    return res.status(400).json({ error: 'Invalid target' });
  }
  if (!ngoName || typeof ngoName !== 'string') {
    return res.status(400).json({ error: 'ngoName required' });
  }

  const mission = await Mission.create({
    id: `miss_${Date.now()}`,
    ngoName,
    title,
    target: numericTarget,
    collected: 0,
    status: 'PENDING_ADMIN',
    lat: Number(lat) || 0,
    lng: Number(lng) || 0,
    urgency,
  });

  res.status(201).json({ mission: mission.toObject() });
});

export default router;

