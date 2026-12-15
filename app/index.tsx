
import React, { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  MaterialCommunityIcons,
} from '@expo/vector-icons';

// Готовые компоненты
import HabitCard from '../../components/HabitCard';
import TaskCard from '../../components/TaskCard';
import StatsPanel from '../../components/StatsPanel';
import FilterTabs from '../../components/FilterTabs';
import StarBackground from '../../components/StarBackground';
import { SectionTitle, SubTitle } from '../../components/Headings';

/* ---------- Типы и начальные данные ---------- */

type HabitCardProps = {
  title: string;
  emoji: string;
  current: number;
  total: number;
  done: boolean;
  onToggle: () => void;
};

const TypedHabitCard = HabitCard as unknown as React.ComponentType<HabitCardProps>;
type Habit = {
  id: string;
  title: string;
  emoji: string;
  current: number;
  goal: number;
  color: string;
  done: boolean;
};

type Task = {
  id: string;
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  done: boolean;
};

type Filter = 'Активные' | 'Завершённые' | 'Всё';

const INITIAL_HABITS: Habit[] = [
  {
    id: 'clean',
    title: 'Уборка',
    emoji: '🧹',
    current: 18,
    goal: 30,
    color: '#a6e88a',
    done: false,
  },
  {
    id: 'hygiene',
    title: 'Гигиена',
    emoji: '🏃',
    current: 30,
    goal: 60,
    color: '#ee5d6c',
    done: true,
  },
  {
    id: 'run',
    title: 'Бег',
    emoji: '🏃‍♀️',
    current: 56,
    goal: 70,
    color: '#eeee5e',
    done: false,
  },
  {
    id: 'water',
    title: 'Вода',
    emoji: '💧',
    current: 9,
    goal: 30,
    color: '#5ee0d0',
    done: false,
  },
  {
    id: 'read',
    title: 'Чтение',
    emoji: '📚',
    current: 21,
    goal: 30,
    color: '#b98cf5',
    done: false,
  },
];

const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Вытащить бельё из стирки',
    icon: 'washing-machine',
    done: false,
  },
  {
    id: 't2',
    title: 'Помыть посуду',
    icon: 'silverware-clean',
    done: true,
  },
  {
    id: 't3',
    title: 'Полить цветы',
    icon: 'flower',
    done: true,
  },
];

// Порядок элементов в панели статистики
const RING_ORDER = [
  'clean',
  'hygiene',
  'run',
  null,
  'water',
  'read',
];

const FILTERS: Filter[] = [
  'Активные',
  'Завершённые',
  'Всё',
];

/* ---------- Блок активных и завершённых ---------- */

function Section(props: {
  title: string;
  habits: Habit[];
  tasks: Task[];
  onToggleHabit: (id: string) => void;
  onToggleTask: (id: string) => void;
}) {
  const empty =
    props.habits.length === 0 &&
    props.tasks.length === 0;

  return (
    <View>
      <SectionTitle>{props.title}</SectionTitle>

      {empty && (
        <Text style={styles.empty}>
          Пока ничего нет
        </Text>
      )}

      {props.habits.length > 0 && (
        <SubTitle>Привычки</SubTitle>
      )}

{props.habits.map((habit) => (
  <TypedHabitCard
    key={habit.id}
    title={habit.title}
    emoji={habit.emoji}
    current={habit.current}
    total={habit.goal}
    done={habit.done}
    onToggle={() => props.onToggleHabit(habit.id)}
  />
))}

      {props.tasks.length > 0 && (
        <SubTitle>Дела</SubTitle>
      )}

      {props.tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          icon={task.icon}
          done={task.done}
          onToggle={() => props.onToggleTask(task.id)}
        />
      ))}
    </View>
  );
}

/* ---------- Главная страница ---------- */

function HomeContent(props: {
  habits: Habit[];
  tasks: Task[];
  onToggleHabit: (id: string) => void;
  onToggleTask: (id: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>('Всё');

  const { habits, tasks } = props;

  const doneTasks = tasks.filter((task) => task.done).length;

  // Формируем данные для готового компонента StatsPanel
  const statsItems = RING_ORDER.map((id) => {
    if (id === null) {
      return {
        title: 'Дела',
        label: `${doneTasks}/${tasks.length}`,
        progress: tasks.length
          ? doneTasks / tasks.length
          : 0,
        color: '#5cb4f0',
      };
    }

    const habit = habits.find((item) => item.id === id);

    if (!habit) return null;

    const progress = habit.goal > 0
      ? habit.current / habit.goal
      : 0;

    return {
      title: habit.title,
      label: `${Math.round(Math.min(progress, 1) * 100)}%`,
      progress,
      color: habit.color,
    };
  }).filter((item) => item !== null);

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.homeContent}
      showsVerticalScrollIndicator={false}
    >

      {/* Панель статистики */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsScroll}
      >
        <View style={styles.statsWrapper}>
          <StatsPanel items={statsItems} />
        </View>
      </ScrollView>

      {/* Фильтры */}

      <View style={styles.filters}>
        <FilterTabs
          options={FILTERS}
          value={filter}
          onChange={(value: Filter) => setFilter(value)}
        />
      </View>

      {/* Активные элементы */}

      {filter !== 'Завершённые' && (
        <Section
          title="Активные"
          habits={habits.filter((habit) => !habit.done)}
          tasks={tasks.filter((task) => !task.done)}
          onToggleHabit={props.onToggleHabit}
          onToggleTask={props.onToggleTask}
        />
      )}

      {/* Завершённые элементы */}

      {filter !== 'Активные' && (
        <Section
          title="Завершённые"
          habits={habits.filter((habit) => habit.done)}
          tasks={tasks.filter((task) => task.done)}
          onToggleHabit={props.onToggleHabit}
          onToggleTask={props.onToggleTask}
        />
      )}

    </ScrollView>
  );
}

/* ---------- Основной компонент ---------- */

export default function HomeScreen() {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // Отметка привычки
  const toggleHabit = (id: string) => {
    setHabits((list) =>
      list.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              done: !habit.done,
              current: habit.current + (habit.done ? -1 : 1),
            }
          : habit
      )
    );
  };

  // Отметка дела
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
    <StarBackground>
      <HomeContent
        habits={habits}
        tasks={tasks}
        onToggleHabit={toggleHabit}
        onToggleTask={toggleTask}
      />
    </StarBackground>
  );
}

/* ---------- Стили главной страницы ---------- */

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  homeContent: {
    paddingHorizontal: 25,
    paddingBottom: 24,
  },

  statsScroll: {
    marginTop: 22,
  },

  statsWrapper: {
    width: 510,
  },

  filters: {
    marginTop: 22,
    marginBottom: 4,
  },

  empty: {
    color: '#888',
    fontSize: 15,
    marginTop: 10,
    marginLeft: 6,
  },
});
