import express from 'express';
import { Store } from '../models/Store.js';
import { StoreProduct } from '../models/StoreProduct.js';
import { requireAuth, requireRole } from '../middleware/requireAuth.js';

const router = express.Router();

// Public for any logged-in user: list stores + products
router.get('/', requireAuth, async (_req, res) => {
  const stores = await Store.find({ isActive: true }).sort({ createdAt: 1 }).lean();
  const products = await StoreProduct.find({ isAvailable: true }).sort({ createdAt: 1 }).lean();

  const byStore = stores.map((store) => ({
    ...store,
    products: products.filter((p) => p.storeId === store.id),
  }));

  res.json({ stores: byStore });
});

// Admin-only: create a new store
router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
  const { name, type, description = '', location = '' } = req.body || {};
  if (!name || !type) {
    return res.status(400).json({ error: 'name and type are required' });
  }

  const store = await Store.create({
    id: `store_${Date.now()}`,
    name,
    type,
    description,
    location,
    isActive: true,
  });

  res.status(201).json({ store: store.toObject() });
});

// Admin-only: add a product to an existing store
router.post('/:storeId/products', requireAuth, requireRole('admin'), async (req, res) => {
  const { storeId } = req.params;
  const { name, price, category = '', description = '' } = req.body || {};

  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'name required' });
  }
  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ error: 'Invalid price' });
  }

  const store = await Store.findOne({ id: storeId }).lean();
  if (!store) return res.status(404).json({ error: 'Store not found' });

  const product = await StoreProduct.create({
    id: `prod_${Date.now()}`,
    storeId: store.id,
    name,
    price: numericPrice,
    category,
    description,
    isAvailable: true,
  });

  res.status(201).json({ product: product.toObject() });
});

export default router;

