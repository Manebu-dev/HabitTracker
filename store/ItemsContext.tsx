import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';

/* ---------- Типы ---------- */

export type TaskIcon = keyof typeof MaterialCommunityIcons.glyphMap;

export type Habit = {
  id: string;
  title: string;
  emoji: string;
  current: number;
  goal: number;
  color: string;
  done: boolean;
  showPercent: boolean;       // false — в кольце «5/30» вместо процентов
  time?: string | null;       // время выполнения «ЧЧ:ММ»
  description?: string;
  reminder?: string;
  weekDays?: string[];        // дни недели повторения
  monthDay?: number | null;   // число месяца повторения
};

export type Task = {
  id: string;
  title: string;
  icon: TaskIcon;
  done: boolean;
  description?: string;
  reminder?: string;
  time?: string | null;       // время выполнения «ЧЧ:ММ»
  date?: string | null;       // дата в формате ГГГГ-ММ-ДД
};

// Данные, которые передаёт экран создания (без служебных полей)
export type NewHabit = Omit<Habit, 'id' | 'current' | 'done' | 'color'>;
export type NewTask = Omit<Task, 'id' | 'done'>;

/* ---------- Начальные данные ---------- */

const INITIAL_HABITS: Habit[] = [
  { id: 'clean', title: 'Уборка', emoji: '🧹', current: 18, goal: 30, color: '#a6e88a', done: false, showPercent: true },
  { id: 'hygiene', title: 'Гигиена', emoji: '🏃', current: 30, goal: 60, color: '#ee5d6c', done: true, showPercent: true },
  { id: 'run', title: 'Бег', emoji: '🏃‍♀️', current: 56, goal: 70, color: '#eeee5e', done: false, showPercent: true },
  { id: 'water', title: 'Вода', emoji: '💧', current: 9, goal: 30, color: '#5ee0d0', done: false, showPercent: true },
  { id: 'read', title: 'Чтение', emoji: '📚', current: 21, goal: 30, color: '#b98cf5', done: false, showPercent: true },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Вытащить бельё из стирки', icon: 'washing-machine', done: false },
  { id: 't2', title: 'Помыть посуду', icon: 'silverware-clean', done: true },
  { id: 't3', title: 'Полить цветы', icon: 'flower', done: true },
];

// Цвета колец для новых привычек (идут по кругу)
const RING_COLORS = ['#f0a35e', '#5cb4f0', '#f07ab8', '#9be08a', '#e6e457', '#b98cf5'];

/* ---------- Хранилище ---------- */

type ItemsContextValue = {
  habits: Habit[];
  tasks: Task[];
  addHabit: (data: NewHabit) => void;
  addTask: (data: NewTask) => void;
  toggleHabit: (id: string) => void;
  toggleTask: (id: string) => void;
};

const ItemsContext = createContext<ItemsContextValue | null>(null);

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addHabit = (data: NewHabit) => {
    setHabits((list) => [
      ...list,
      {
        ...data,
        id: `h${Date.now()}`,
        current: 0,
        done: false,
        color: RING_COLORS[list.length % RING_COLORS.length],
      },
    ]);
  };

  const addTask = (data: NewTask) => {
    setTasks((list) => [...list, { ...data, id: `t${Date.now()}`, done: false }]);
  };

  const toggleHabit = (id: string) => {
    setHabits((list) =>
      list.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              done: !habit.done,
              current: Math.max(0, habit.current + (habit.done ? -1 : 1)),
            }
          : habit
      )
    );
  };

  const toggleTask = (id: string) => {
    setTasks((list) =>
      list.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <ItemsContext.Provider
      value={{ habits, tasks, addHabit, addTask, toggleHabit, toggleTask }}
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