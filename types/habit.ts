export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type HabitType = 'boolean';
export type HabitStatus = 'active' | 'archived';

export interface Habit {
  id: string;
  title: string;
  color: string;
  icon: string;
  type: HabitType;
  scheduleDays: Weekday[];
  reminderTime?: string;
  status: HabitStatus;
  createdAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
}
