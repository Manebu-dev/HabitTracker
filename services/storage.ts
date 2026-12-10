import { HABIT_LIMITS } from '../constants/storage';
import { Habit, HabitLog, Weekday } from '../types/habit';

export interface HabitStorage {
  getHabits(): Promise<Habit[]>;
  saveHabit(habit: Habit): Promise<void>;
  getLogsByDate(date: string): Promise<HabitLog[]>;
  toggleLog(habitId: string, date: string): Promise<HabitLog>;
}

export function validateHabitDraft(title: string, scheduleDays: Weekday[]): string | null {
  const trimmed = title.trim();
  if (trimmed.length < HABIT_LIMITS.minTitleLength) return 'Минимум 2 символа';
  if (trimmed.length > HABIT_LIMITS.maxTitleLength) return 'Максимум 50 символов';
  if (scheduleDays.length === 0) return 'Выбери хотя бы один день';
  return null;
}

export function isScheduledForDate(habit: Habit, date: Date): boolean {
  if (habit.status !== 'active') return false;
  const jsDay = date.getDay();
  const weekday = (jsDay === 0 ? 7 : jsDay) as Weekday;
  return habit.scheduleDays.includes(weekday);
}

const habitsMemory: Habit[] = [];
const logsMemory: HabitLog[] = [];

export const memoryHabitStorage: HabitStorage = {
  async getHabits() {
    return [...habitsMemory];
  },
  async saveHabit(habit) {
    const index = habitsMemory.findIndex((item) => item.id === habit.id);
    if (index >= 0) {
      habitsMemory[index] = habit;
      return;
    }
    const activeCount = habitsMemory.filter((item) => item.status === 'active').length;
    if (habit.status === 'active' && activeCount >= HABIT_LIMITS.maxActiveFree) {
      throw new Error(`Лимит активных привычек: ${HABIT_LIMITS.maxActiveFree}`);
    }
    habitsMemory.push(habit);
  },
  async getLogsByDate(date) {
    return logsMemory.filter((log) => log.date === date);
  },
  async toggleLog(habitId, date) {
    const existing = logsMemory.find((log) => log.habitId === habitId && log.date === date);
    if (existing) {
      existing.completed = !existing.completed;
      return { ...existing };
    }
    const created: HabitLog = {
      id: `${habitId}:${date}`,
      habitId,
      date,
      completed: true,
    };
    logsMemory.push(created);
    return { ...created };
  },
};
