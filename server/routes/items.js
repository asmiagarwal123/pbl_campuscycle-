import express from 'express';
import { Item } from '../models/Item.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { status, type } = req.query || {};
  const q = {};
  if (status) q.status = status;
  if (type) q.type = type;
  const items = await Item.find(q).sort({ createdAt: -1 }).lean();
  res.json({ items });
});

router.post('/', requireAuth, async (req, res) => {
  const {
    title,
    price,
    type,
    condition = 'Good',
    proofOfBill = false,
    returnDeadline = '',
    missionId = '',
    image = '',
  } = req.body || {};

  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title required' });
  }
  if (!['flash', 'thrift', 'donate'].includes(type)) {
    return res.status(400).json({ error: 'Invalid item type' });
  }
  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: 'Invalid price' });
  }

  if (type === 'flash') {
    if (!(numericPrice < 5000)) {
      return res
        .status(400)
        .json({ error: 'Flash Return price must be strictly under ₹5,000.' });
    }
    if (!proofOfBill) {
      return res
        .status(400)
        .json({ error: 'Proof of bill/receipt is required for Flash Returns.' });
    }
    if (!returnDeadline) {
      return res.status(400).json({ error: 'returnDeadline required for flash' });
    }
  }

  if (type === 'donate' && !missionId) {
    return res.status(400).json({ error: 'missionId required for donate items' });
  }

  const status = type === 'thrift' ? 'ACTIVE' : 'PENDING_ADMIN';

  const newItem = await Item.create({
    id: `it_${Date.now()}`,
    title,
    price: type === 'donate' ? 0 : numericPrice,
    type,
    status,
    condition,
    proofOfBill: Boolean(proofOfBill),
    returnDeadline,
    missionId,
    sellerId: req.user.id,
    image:
      image ||
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
  });

  res.status(201).json({ item: newItem.toObject() });
});

export default router;

