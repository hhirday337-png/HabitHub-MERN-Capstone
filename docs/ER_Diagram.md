# HabitHub ER Diagram

```text
USER
----
_id (PK)
name
email (unique)
password (hashed)
role
refreshToken
createdAt

  1
  |
  | owns
  |
  N

HABIT
-----
_id (PK)
user (FK -> User._id)
title
description
frequency
targetPerWeek
active
createdAt

  1
  |
  | has
  |
  N

CHECKIN
-------
_id (PK)
user (FK -> User._id)
habit (FK -> Habit._id)
date
createdAt
```

Relationships:
- User 1-to-many Habit.
- User 1-to-many CheckIn.
- Habit 1-to-many CheckIn.
- A unique compound index on `(habit, date)` prevents a second check-in for the same habit on the same date.
