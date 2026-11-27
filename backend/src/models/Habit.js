import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, trim: true, maxlength: 300, default: '' },
  frequency: { type: String, enum: ['daily', 'weekly'], default: 'daily' },
  targetPerWeek: { type: Number, min: 1, max: 7, default: 7 },
  active: { type: Boolean, default: true }
}, { timestamps: true });

habitSchema.index({ user: 1, active: 1 });
export default mongoose.model('Habit', habitSchema);
