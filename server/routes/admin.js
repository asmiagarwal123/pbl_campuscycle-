import express from 'express';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';
import { Item } from '../models/Item.js';
import { Mission } from '../models/Mission.js';

const router = express.Router();

router.use(requireAuth, requireRole('admin'));

router.post('/items/:itemId/approve', async (req, res) => {
  const { itemId } = req.params;
  const item = await Item.findOneAndUpdate(
    { id: itemId },
    { $set: { status: 'ACTIVE' } },
    { new: true }
  ).lean();
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json({ item });
});

router.delete('/items/:itemId', async (req, res) => {
  const { itemId } = req.params;
  const deleted = await Item.findOneAndDelete({ id: itemId }).lean();
  if (!deleted) return res.status(404).json({ error: 'Item not found' });
  res.json({ ok: true });
});

router.post('/missions/:missionId/approve', async (req, res) => {
  const { missionId } = req.params;
  const mission = await Mission.findOneAndUpdate(
    { id: missionId },
    { $set: { status: 'ACTIVE' } },
    { new: true }
  ).lean();
  if (!mission) return res.status(404).json({ error: 'Mission not found' });
  res.json({ mission });
});

router.delete('/missions/:missionId', async (req, res) => {
  const { missionId } = req.params;
  const deleted = await Mission.findOneAndDelete({ id: missionId }).lean();
  if (!deleted) return res.status(404).json({ error: 'Mission not found' });
  res.json({ ok: true });
});

export default router;

