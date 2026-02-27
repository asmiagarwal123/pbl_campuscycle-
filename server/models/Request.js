import mongoose from 'mongoose';

const RequestSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // req_*
    userId: { type: String, required: true }, // User.id
    userName: { type: String, required: true },
    title: { type: String, required: true },
    status: { type: String, required: true, enum: ['OPEN', 'FULFILLED'] },
    timestamp: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Request = mongoose.model('Request', RequestSchema);

