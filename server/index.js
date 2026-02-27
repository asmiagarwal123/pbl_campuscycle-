import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';

import authRouter from './routes/auth.js';
import itemsRouter from './routes/items.js';
import missionsRouter from './routes/missions.js';
import ordersRouter from './routes/orders.js';
import requestsRouter from './routes/requests.js';
import adminRouter from './routes/admin.js';
import storesRouter from './routes/stores.js';
import storeOrdersRouter from './routes/storeOrders.js';
import { seedIfEmpty } from './seed/seedIfEmpty.js';

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const corsOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'campuscycle-api' });
});

app.use('/api/auth', authRouter);
app.use('/api/items', itemsRouter);
app.use('/api/missions', missionsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/admin', adminRouter);
app.use('/api/stores', storesRouter);
app.use('/api/store-orders', storeOrdersRouter);

const PORT = Number(process.env.PORT || 5050);
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campuscycle';

async function start() {
  mongoose.set('strictQuery', true);
  const allowInMemory = (process.env.USE_INMEMORY_MONGO || 'true').toLowerCase() !== 'false';

  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
  } catch (err) {
    if (!allowInMemory) throw err;

    console.warn(
      `MongoDB not reachable at ${MONGODB_URI}. Falling back to in-memory MongoDB for dev.`
    );
    const mem = await MongoMemoryServer.create();
    const memUri = mem.getUri('campuscycle');
    await mongoose.connect(memUri);
  }
  await seedIfEmpty();

  app.listen(PORT, () => {
    console.log(`CampusCycle API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

