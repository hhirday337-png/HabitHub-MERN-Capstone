import User from '../models/User.js';
import Habit from '../models/Habit.js';
import CheckIn from '../models/CheckIn.js';

export async function overview(req, res) {
  const [users, habits, checkIns, recentUsers] = await Promise.all([
    User.countDocuments(),
    Habit.countDocuments(),
    CheckIn.countDocuments(),
    User.find().select('name email role createdAt').sort({ createdAt: -1 }).limit(10)
  ]);
  res.json({ totals: { users, habits, checkIns }, recentUsers });
}
