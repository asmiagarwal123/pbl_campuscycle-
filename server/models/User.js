import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // legacy-friendly id used by UI
    role: { type: String, required: true, enum: ['student', 'ngo', 'admin'] },
    email: { type: String, required: true, index: true },
    name: { type: String, required: true },
    passwordHash: { type: String, default: '' },

    karmaCoins: { type: Number, default: 0 },
    volunteerHours: { type: Number, default: 0 },
    co2Saved: { type: Number, default: 0 },
    campusRank: { type: Number, default: 0 },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1, role: 1 }, { unique: true });

export const User = mongoose.model('User', UserSchema);

