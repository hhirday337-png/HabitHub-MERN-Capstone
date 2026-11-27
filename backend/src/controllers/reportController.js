import CheckIn from '../models/CheckIn.js';
import Habit from '../models/Habit.js';

export async function summary(req, res) {
  const period = req.query.period === 'month' ? 'month' : 'week';
  const now = new Date();
  const start = new Date(now);
  if (period === 'week') start.setDate(now.getDate() - 6);
  else start.setDate(1);
  const startDate = start.toISOString().slice(0, 10);
  const endDate = now.toISOString().slice(0, 10);

  const [habits, totals, byDay] = await Promise.all([
    Habit.countDocuments({ user: req.user._id, active: true }),
    CheckIn.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: '$habit', count: { $sum: 1 } } },
      { $group: { _id: null, completions: { $sum: '$count' }, habitsCompleted: { $sum: 1 } } }
    ]),
    CheckIn.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: '$date', completions: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ])
  ]);
  res.json({ period, startDate, endDate, activeHabits: habits, completions: totals[0]?.completions || 0, habitsWithCompletions: totals[0]?.habitsCompleted || 0, byDay });
}
