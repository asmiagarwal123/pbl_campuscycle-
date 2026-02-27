import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // ord_*
    batchId: { type: String, required: true },
    itemId: { type: String, required: true }, // Item.id
    buyerId: { type: String, required: true }, // User.id
    pin: { type: String, required: true }, // 4-digit PIN
    status: {
      type: String,
      required: true,
      enum: ['PENDING_HANDOVER', 'COMPLETED'],
    },
    paymentMode: { type: String, required: true, enum: ['UPI', 'COD'] },
    reservationExpiry: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);

