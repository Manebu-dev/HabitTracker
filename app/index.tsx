<<<<<<< HEAD
import React, { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  MaterialCommunityIcons,
} from '@expo/vector-icons';

// Готовые компоненты
import HabitCard from '../components/HabitCard';
import TaskCard from '../components/TaskCard';
import StatsPanel from '../components/StatsPanel';
import FilterTabs from '../components/FilterTabs';
import DayStrip from '../components/DayStrip';
import StarBackground from '../components/StarBackground';
import { SectionTitle, SubTitle } from '../components/Headings';
import {
  useItems,
  habitOccursOn,
  taskOccursOn,
  toISODate,
  type Habit,
  type Task,
} from '../store/ItemsContext';

/* ---------- Типы и начальные данные ---------- */

type Filter = 'Активные' | 'Завершённые';

const FILTERS: Filter[] = ['Активные', 'Завершённые'];

/* ---------- Блок активных и завершённых ---------- */

function Section(props: {
  title: string;
  habits: Habit[];
  tasks: Task[];
  dayISO: string;            // выбранный день ГГГГ-ММ-ДД
  onToggleHabit: (id: string) => void;
  onToggleTask: (id: string) => void;
  right?: React.ReactNode;   // то, что стоит справа от заголовка (фильтры)
}) {
  const empty =
    props.habits.length === 0 &&
    props.tasks.length === 0;

  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <SectionTitle>{props.title}</SectionTitle>
      </View>

      {empty && (
        <Text style={styles.empty}>
          Пока ничего нет
        </Text>
      )}

      {props.habits.length > 0 && (
        <SubTitle>Привычки</SubTitle>
      )}

      {props.habits.map((habit) => (
        <HabitCard
          key={habit.id}
          title={habit.title}
          emoji={habit.emoji}
          current={habit.doneDates.length}
          total={habit.goal}
          done={habit.doneDates.includes(props.dayISO)}
          time={habit.time}
          date={props.dayISO}
          reminder={habit.reminder}
          description={habit.description}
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
          time={task.time}
          date={task.date}
          reminder={task.reminder}
          description={task.description}
          onToggle={() => props.onToggleTask(task.id)}
        />
      ))}

      {/* Фильтры: лежат поверх правого края секции, не сдвигая содержимое */}
      {props.right && <View style={styles.headingRight}>{props.right}</View>}
=======
﻿import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text>Главный экран в разработке</Text>
>>>>>>> origin/develop
    </View>
  );
}

<<<<<<< HEAD
/* ---------- Главная страница ---------- */

function HomeContent(props: {
  habits: Habit[];
  tasks: Task[];
  onToggleHabit: (id: string, dayISO: string) => void;
  onToggleTask: (id: string) => void;
}) {
  // Выбранные фильтры. Ничего не выбрано или выбраны оба — показываем всё,
  // выбран один — показываем только его
  const [filters, setFilters] = useState<Filter[]>([]);
  const [selectedDay, setSelectedDay] = useState(() => new Date());

  const toggleFilter = (item: Filter) => {
    setFilters((list) =>
      list.includes(item) ? list.filter((f) => f !== item) : [...list, item]
    );
  };

  const showAll = filters.length !== 1;
  const showActive = showAll || filters.includes('Активные');
  const showDone = showAll || filters.includes('Завершённые');

  // Кнопки стоят справа от первого показанного заголовка
  const tabs = (
    <FilterTabs options={FILTERS} selected={filters} onToggle={toggleFilter} />
  );

  const { habits, tasks } = props;

  // Что выпадает на выбранный день
  const dayISO = toISODate(selectedDay);
  const dayHabits = habits.filter((habit) => habitOccursOn(habit, selectedDay));
  const dayTasks = tasks.filter((task) => taskOccursOn(task, selectedDay));
  const isHabitDone = (habit: Habit) => habit.doneDates.includes(dayISO);

  const doneTasks = tasks.filter((task) => task.done).length;

  const { width } = useWindowDimensions();

  // Кружки: привычки по порядку, кружок «Дела» стоит после первых трёх
  const habitRings = habits.map((habit) => {
    const current = habit.doneDates.length;
    const progress = habit.goal > 0 ? current / habit.goal : 0;

    return {
      id: habit.id,
      title: habit.title,
      label: habit.showPercent
        ? `${Math.round(Math.min(progress, 1) * 100)}%`
        : `${current}/${habit.goal}`,
      progress,
      color: habit.color,
    };
  });

  const tasksRing = {
    id: 'tasks',
    title: 'Дела',
    label: `${doneTasks}/${tasks.length}`,
    progress: tasks.length ? doneTasks / tasks.length : 0,
    color: '#5cb4f0',
  };

  const statsItems = [...habitRings];
  statsItems.splice(Math.min(3, statsItems.length), 0, tasksRing);

  // Каждому кружку отводим по 85 px, но не меньше ширины экрана
  const statsWidth = Math.max(statsItems.length * 85, width - 50);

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
        <View style={{ width: statsWidth }}>
          <StatsPanel items={statsItems} />
        </View>
      </ScrollView>

      {/* Дни недели и месяц */}

      <View style={styles.dayStrip}>
        <DayStrip selected={selectedDay} onSelect={setSelectedDay} />
      </View>

      {/* Активные элементы */}

      {showActive && (
        <Section
          title="Активные"
          habits={dayHabits.filter((habit) => !isHabitDone(habit))}
          tasks={dayTasks.filter((task) => !task.done)}
          dayISO={dayISO}
          onToggleHabit={(id) => props.onToggleHabit(id, dayISO)}
          onToggleTask={props.onToggleTask}
          right={tabs}
        />
      )}

      {/* Завершённые элементы */}

      {showDone && (
        <Section
          title="Завершённые"
          habits={dayHabits.filter(isHabitDone)}
          tasks={dayTasks.filter((task) => task.done)}
          dayISO={dayISO}
          onToggleHabit={(id) => props.onToggleHabit(id, dayISO)}
          onToggleTask={props.onToggleTask}
          right={!showActive ? tabs : undefined}
        />
      )}

    </ScrollView>
  );
}

/* ---------- Основной компонент ---------- */

export default function HomeScreen() {
  const { habits, tasks, toggleHabit, toggleTask } = useItems();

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

  dayStrip: {
    marginTop: 22,
  },

  // minHeight нужен, чтобы две кнопки помещались, даже когда в секции пусто
  section: {
    minHeight: 72,
  },

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // Кнопки не сдвигают содержимое: лежат поверх правого края блока
  headingRight: {
    position: 'absolute',
    right: 0,
    top: 12,
    zIndex: 3,
  },

  empty: {
    color: '#888',
    fontSize: 15,
    marginTop: 10,
    marginLeft: 6,
  },
});
=======
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
>>>>>>> origin/develop
