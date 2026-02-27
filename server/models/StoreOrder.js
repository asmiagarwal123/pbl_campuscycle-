import mongoose from 'mongoose';

const StoreOrderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // so_*
    storeId: { type: String, required: true }, // Store.id
    studentId: { type: String, required: true }, // User.id
    items: [
      {
        productId: { type: String, required: true }, // StoreProduct.id
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        price: { type: Number, required: true }, // per unit at time of order
      },
    ],
    status: {
      type: String,
      required: true,
      enum: ['PENDING', 'OUT_FOR_DELIVERY', 'DELIVERED'],
      default: 'PENDING',
    },
    hostelBlock: { type: String, required: true },
    roomNumber: { type: String, required: true },
  },
  { timestamps: true }
);

export const StoreOrder = mongoose.model('StoreOrder', StoreOrderSchema);

