import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';

/* ---------- Типы ---------- */

export type TaskIcon = keyof typeof MaterialCommunityIcons.glyphMap;

export type Habit = {
  id: string;
  title: string;
  emoji: string;
  goal: number;
  color: string;
  showPercent: boolean;
  createdAt: string;
  doneDates: string[];
  time?: string | null;
  description?: string;
  reminder?: string;
  weekDays?: string[];
  monthDay?: number | null;
  date?: string | null;
};

export type Task = {
  id: string;
  title: string;
  icon: TaskIcon;
  done: boolean;
  createdAt: string;
  description?: string;
  reminder?: string;
  time?: string | null;
  date?: string | null;
};

export type NewHabit = Omit<Habit, 'id' | 'color' | 'createdAt' | 'doneDates'>;
export type NewTask = Omit<Task, 'id' | 'done' | 'createdAt'>;

/* ---------- Даты и расписание ---------- */

const WEEK_DAYS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function habitOccursOn(habit: Habit, day: Date): boolean {
  const iso = toISODate(day);

  if (iso < habit.createdAt) return false;

  const weekDays = habit.weekDays ?? [];
  const hasWeekly = weekDays.length > 0;
  const hasMonthly = habit.monthDay != null;
  const hasDate = !!habit.date;

  if (!hasWeekly && !hasMonthly && !hasDate) return true;

  if (hasDate && habit.date === iso) return true;

  if (
    hasWeekly &&
    weekDays.includes(WEEK_DAYS[(day.getDay() + 6) % 7])
  ) {
    return true;
  }

  if (hasMonthly && habit.monthDay === day.getDate()) return true;

  return false;
}

export function taskOccursOn(task: Task, day: Date): boolean {
  const iso = toISODate(day);

  if (task.date) return task.date === iso;

  return iso >= task.createdAt;
}

/* ---------- Хранилище ---------- */

const RING_COLORS = [
  '#a6e88a',
  '#ee5d6c',
  '#eeee5e',
  '#5ee0d0',
  '#b98cf5',
  '#f0a35e',
  '#5cb4f0',
  '#f07ab8',
];

type ItemsContextValue = {
  habits: Habit[];
  tasks: Task[];
  addHabit: (data: NewHabit) => void;
  updateHabit: (id: string, data: NewHabit) => void;
  deleteHabit: (id: string) => void;
  addTask: (data: NewTask) => void;
  toggleHabit: (id: string, dayISO: string) => void;
  toggleTask: (id: string) => void;
};

const ItemsContext = createContext<ItemsContextValue | null>(null);

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const addHabit = (data: NewHabit) => {
    setHabits((list) => [
      ...list,
      {
        ...data,
        id: `h${Date.now()}`,
        color: RING_COLORS[list.length % RING_COLORS.length],
        createdAt: toISODate(new Date()),
        doneDates: [],
      },
    ]);
  };

  // Изменение существующей привычки без сброса её истории
  const updateHabit = (id: string, data: NewHabit) => {
    setHabits((list) =>
      list.map((habit) =>
        habit.id === id
          ? { ...habit, ...data }
          : habit
      )
    );
  };

  // Удаление только выбранной привычки
  const deleteHabit = (id: string) => {
    setHabits((list) =>
      list.filter((habit) => habit.id !== id)
    );
  };

  const addTask = (data: NewTask) => {
    setTasks((list) => [
      ...list,
      {
        ...data,
        id: `t${Date.now()}`,
        done: false,
        createdAt: toISODate(new Date()),
      },
    ]);
  };

  const toggleHabit = (id: string, dayISO: string) => {
    setHabits((list) =>
      list.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              doneDates: habit.doneDates.includes(dayISO)
                ? habit.doneDates.filter((d) => d !== dayISO)
                : [...habit.doneDates, dayISO],
            }
          : habit
      )
    );
  };

  const toggleTask = (id: string) => {
    setTasks((list) =>
      list.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  return (
    <ItemsContext.Provider
      value={{
        habits,
        tasks,
        addHabit,
        updateHabit,
        deleteHabit,
        addTask,
        toggleHabit,
        toggleTask,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  const value = useContext(ItemsContext);

  if (!value) {
    throw new Error('useItems нужно вызывать внутри <ItemsProvider>');
  }

  return value;
}