import express from 'express';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';
import { Order } from '../models/Order.js';
import { Item } from '../models/Item.js';
import { Mission } from '../models/Mission.js';
import { User } from '../models/User.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const q = {};
  if (!['admin', 'ngo'].includes(req.user.role)) {
    q.buyerId = req.user.id;
  }
  const orders = await Order.find(q).sort({ createdAt: -1 }).lean();
  res.json({ orders });
});

router.post('/checkout', requireAuth, requireRole('student'), async (req, res) => {
  const { itemIds, paymentMode } = req.body || {};
  if (!Array.isArray(itemIds) || itemIds.length === 0) {
    return res.status(400).json({ error: 'itemIds required' });
  }
  if (!['UPI', 'COD'].includes(paymentMode)) {
    return res.status(400).json({ error: 'Invalid paymentMode' });
  }

  const items = await Item.find({ id: { $in: itemIds } }).lean();
  const missing = itemIds.filter((id) => !items.some((i) => i.id === id));
  if (missing.length > 0) {
    return res.status(400).json({ error: `Unknown item(s): ${missing.join(', ')}` });
  }

  const notActive = items.filter((i) => i.status !== 'ACTIVE');
  if (notActive.length > 0) {
    return res.status(400).json({ error: 'Some items are not available' });
  }

  const batchPin = Math.floor(1000 + Math.random() * 9000).toString();
  const batchId = `batch_${Date.now()}`;
  const reservationExpiry = Date.now() + 24 * 60 * 60 * 1000;

  const ordersToCreate = itemIds.map((itemId) => ({
    id: `ord_${Math.random().toString(36).slice(2, 11)}`,
    batchId,
    itemId,
    buyerId: req.user.id,
    pin: batchPin,
    status: 'PENDING_HANDOVER',
    paymentMode,
    reservationExpiry,
  }));

  await Order.insertMany(ordersToCreate);
  await Item.updateMany({ id: { $in: itemIds } }, { $set: { status: 'RESERVED' } });

  res.status(201).json({ batchPin, batchId, reservationExpiry });
});

router.post('/verify-pin', requireAuth, requireRole('ngo', 'admin'), async (req, res) => {
  const { pin } = req.body || {};
  const pinValue = String(pin || '');
  if (pinValue.length !== 4) return res.status(400).json({ error: 'Invalid PIN' });

  const now = Date.now();
  const matchingOrders = await Order.find({
    pin: pinValue,
    status: 'PENDING_HANDOVER',
    reservationExpiry: { $gt: now },
  }).lean();

  if (matchingOrders.length === 0) {
    return res.json({ success: false });
  }

  const orderIds = matchingOrders.map((o) => o.id);
  const itemIds = matchingOrders.map((o) => o.itemId);

  await Order.updateMany({ id: { $in: orderIds } }, { $set: { status: 'COMPLETED' } });
  await Item.updateMany({ id: { $in: itemIds } }, { $set: { status: 'COMPLETED' } });

  const completedItems = await Item.find({ id: { $in: itemIds } }).lean();
  const donateItems = completedItems.filter((i) => i.type === 'donate' && i.missionId);

  if (donateItems.length > 0) {
    const missionCounts = donateItems.reduce((acc, it) => {
      acc[it.missionId] = (acc[it.missionId] || 0) + 1;
      return acc;
    }, {});
    await Promise.all(
      Object.entries(missionCounts).map(([missionId, inc]) =>
        Mission.updateOne({ id: missionId }, { $inc: { collected: inc } })
      )
    );
  }

  // Update buyer stats
  const buyerId = matchingOrders[0].buyerId;
  const donateCount = donateItems.length;
  const totalCount = matchingOrders.length;
  await User.updateOne(
    { id: buyerId },
    {
      $inc: {
        karmaCoins: totalCount * 50,
        volunteerHours: donateCount * 2,
        co2Saved: totalCount * 2.5,
      },
    }
  );

  res.json({ success: true });
});

export default router;

