import Habit from '../models/Habit.js';
import CheckIn from '../models/CheckIn.js';

export async function listHabits(req, res) {
  const habits = await Habit.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ habits });
}

export async function createHabit(req, res) {
  const { title, description = '', frequency = 'daily', targetPerWeek = 7 } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Habit title is required' });
  const habit = await Habit.create({ user: req.user._id, title, description, frequency, targetPerWeek });
  res.status(201).json({ habit });
}

export async function getHabit(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
  if (!habit) return res.status(404).json({ message: 'Habit not found' });
  res.json({ habit });
}

export async function updateHabit(req, res) {
  const allowed = ['title', 'description', 'frequency', 'targetPerWeek', 'active'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const habit = await Habit.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id }, updates, { new: true, runValidators: true }
  );
  if (!habit) return res.status(404).json({ message: 'Habit not found' });
  res.json({ habit });
}

export async function deleteHabit(req, res) {
  const habit = await Habit.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!habit) return res.status(404).json({ message: 'Habit not found' });
  await CheckIn.deleteMany({ habit: habit._id, user: req.user._id });
  res.json({ message: 'Habit and its check-ins deleted' });
}

export async function checkIn(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id, active: true });
  if (!habit) return res.status(404).json({ message: 'Active habit not found' });
  const date = req.body.date || new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ message: 'Date must be YYYY-MM-DD' });
  const entry = await CheckIn.create({ user: req.user._id, habit: habit._id, date });
  res.status(201).json({ checkIn: entry });
}

export async function habitCheckIns(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
  if (!habit) return res.status(404).json({ message: 'Habit not found' });
  const checkIns = await CheckIn.find({ habit: habit._id }).sort({ date: -1 });
  const dates = [...new Set(checkIns.map(item => item.date))].sort();
  const dateSet = new Set(dates);
  const today = new Date().toISOString().slice(0, 10);
  const yesterdayDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let currentStreak = 0;
  let cursor = dateSet.has(today) ? today : yesterdayDate;
  while (dateSet.has(cursor)) {
    currentStreak += 1;
    const previous = new Date(`${cursor}T00:00:00.000Z`);
    previous.setUTCDate(previous.getUTCDate() - 1);
    cursor = previous.toISOString().slice(0, 10);
  }
  let longestStreak = 0;
  let run = 0;
  let previousDate = null;
  for (const date of dates) {
    const current = new Date(`${date}T00:00:00.000Z`);
    if (previousDate) {
      const expected = new Date(previousDate);
      expected.setUTCDate(expected.getUTCDate() + 1);
      run = expected.toISOString().slice(0, 10) === date ? run + 1 : 1;
    } else {
      run = 1;
    }
    longestStreak = Math.max(longestStreak, run);
    previousDate = current;
  }
  res.json({ checkIns, currentStreak, longestStreak });
}
