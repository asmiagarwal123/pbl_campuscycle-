import express from 'express';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';
import { Store } from '../models/Store.js';
import { StoreProduct } from '../models/StoreProduct.js';
import { StoreOrder } from '../models/StoreOrder.js';

const router = express.Router();

// Student places a store order
router.post('/', requireAuth, requireRole('student'), async (req, res) => {
  const { storeId, items, hostelBlock, roomNumber } = req.body || {};

  if (!storeId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'storeId and items are required' });
  }
  if (!hostelBlock || !roomNumber) {
    return res.status(400).json({ error: 'hostelBlock and roomNumber are required' });
  }

  const store = await Store.findOne({ id: storeId }).lean();
  if (!store) return res.status(404).json({ error: 'Store not found' });

  const productIds = items.map((i) => i.productId);
  const products = await StoreProduct.find({ id: { $in: productIds } }).lean();
  const missing = productIds.filter((id) => !products.some((p) => p.id === id));
  if (missing.length > 0) {
    return res.status(400).json({ error: `Unknown product(s): ${missing.join(', ')}` });
  }

  const orderItems = items.map((cartItem) => {
    const p = products.find((pp) => pp.id === cartItem.productId);
    const qty = Number(cartItem.qty || 1);
    return {
      productId: p.id,
      name: p.name,
      qty: qty > 0 ? qty : 1,
      price: p.price,
    };
  });

  const order = await StoreOrder.create({
    id: `so_${Date.now()}`,
    storeId: store.id,
    studentId: req.user.id,
    items: orderItems,
    status: 'PENDING',
    hostelBlock,
    roomNumber,
  });

  res.status(201).json({ order: order.toObject() });
});

// Admin view of all store orders
router.get('/', requireAuth, requireRole('admin'), async (_req, res) => {
  const orders = await StoreOrder.find({}).sort({ createdAt: -1 }).lean();
  res.json({ orders });
});

export default router;

