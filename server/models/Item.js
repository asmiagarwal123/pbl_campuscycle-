import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // it_*
    title: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, required: true, enum: ['flash', 'thrift', 'donate'] },
    status: {
      type: String,
      required: true,
      enum: ['PENDING_ADMIN', 'ACTIVE', 'RESERVED', 'COMPLETED'],
    },
    condition: { type: String, default: 'Good' },
    proofOfBill: { type: Boolean, default: false },
    returnDeadline: { type: String, default: '' }, // kept as string for UI usage
    image: { type: String, default: '' }, // can be URL or data URL

    sellerId: { type: String, default: '' }, // User.id
    missionId: { type: String, default: '' }, // Mission.id for donate path
  },
  { timestamps: true }
);

export const Item = mongoose.model('Item', ItemSchema);

