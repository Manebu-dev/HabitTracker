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
import { useItems, type Habit, type Task } from '../store/ItemsContext';

/* ---------- Типы и начальные данные ---------- */

type Filter = 'Активные' | 'Завершённые' | 'Всё';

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
  right?: React.ReactNode;   // то, что стоит справа от заголовка (фильтры)
}) {
  const empty =
    props.habits.length === 0 &&
    props.tasks.length === 0;

  return (
    <View>
      <View style={styles.headingRow}>
        <SectionTitle>{props.title}</SectionTitle>
        {props.right && <View style={styles.headingRight}>{props.right}</View>}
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
          current={habit.current}
          total={habit.goal}
          done={habit.done}
          time={habit.time}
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
  const [selectedDay, setSelectedDay] = useState(() => new Date());

  // Фильтры стоят справа от первого показанного заголовка
  const tabs = (
    <FilterTabs
      options={FILTERS}
      value={filter}
      onChange={(value: Filter) => setFilter(value)}
    />
  );

  const { habits, tasks } = props;

  const doneTasks = tasks.filter((task) => task.done).length;

  const { width } = useWindowDimensions();

  // Кружки: привычки по порядку, кружок «Дела» стоит после первых трёх
  const habitRings = habits.map((habit) => {
    const progress = habit.goal > 0 ? habit.current / habit.goal : 0;

    return {
      id: habit.id,
      title: habit.title,
      label: habit.showPercent
        ? `${Math.round(Math.min(progress, 1) * 100)}%`
        : `${habit.current}/${habit.goal}`,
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

      {filter !== 'Завершённые' && (
        <Section
          title="Активные"
          habits={habits.filter((habit) => !habit.done)}
          tasks={tasks.filter((task) => !task.done)}
          onToggleHabit={props.onToggleHabit}
          onToggleTask={props.onToggleTask}
          right={tabs}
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
          right={filter === 'Завершённые' ? tabs : undefined}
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

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headingRight: {
    marginTop: 14,
  },

  empty: {
    color: '#888',
    fontSize: 15,
    marginTop: 10,
    marginLeft: 6,
  },
});