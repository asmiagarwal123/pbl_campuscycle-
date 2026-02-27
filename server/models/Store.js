import mongoose from 'mongoose';

const StoreSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // store_*
    name: { type: String, required: true },
    type: { type: String, required: true }, // e.g. 'stationery', 'bakery'
    description: { type: String, default: '' },
    location: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Store = mongoose.model('Store', StoreSchema);

