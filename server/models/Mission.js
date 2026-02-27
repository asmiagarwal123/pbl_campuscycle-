import mongoose from 'mongoose';

const MissionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // miss_*
    ngoName: { type: String, required: true },
    title: { type: String, required: true },
    target: { type: Number, required: true },
    collected: { type: Number, default: 0 },
    status: { type: String, required: true, enum: ['PENDING_ADMIN', 'ACTIVE'] },
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 },
    urgency: { type: String, default: 'High' },
  },
  { timestamps: true }
);

export const Mission = mongoose.model('Mission', MissionSchema);

