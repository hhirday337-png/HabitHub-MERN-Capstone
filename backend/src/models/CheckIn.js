import mongoose from 'mongoose';

const checkInSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  habit: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true },
  date: { type: String, required: true } // YYYY-MM-DD in the user's local calendar
}, { timestamps: true });

checkInSchema.index({ habit: 1, date: 1 }, { unique: true });
checkInSchema.index({ user: 1, date: 1 });
export default mongoose.model('CheckIn', checkInSchema);
