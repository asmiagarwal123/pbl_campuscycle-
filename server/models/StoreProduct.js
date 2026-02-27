import mongoose from 'mongoose';

const StoreProductSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // prod_*
    storeId: { type: String, required: true }, // Store.id
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, default: '' },
    description: { type: String, default: '' },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const StoreProduct = mongoose.model('StoreProduct', StoreProductSchema);

