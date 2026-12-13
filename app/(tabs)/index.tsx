import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import Stars, { CARD_STARS, SCREEN_STARS } from '../../components/Stars';

/* ---------- Типы и начальные данные ---------- */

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

type Filter = 'active' | 'done' | 'all';

const INITIAL_HABITS: Habit[] = [
  { id: 'clean', title: 'Уборка', emoji: '🧹', current: 18, goal: 30, color: '#a6e88a', done: false },
  { id: 'hygiene', title: 'Гигиена', emoji: '🏃', current: 30, goal: 60, color: '#ee5d6c', done: true },
  { id: 'run', title: 'Бег', emoji: '🏃‍♀️', current: 56, goal: 70, color: '#eeee5e', done: false },
  { id: 'water', title: 'Вода', emoji: '💧', current: 9, goal: 30, color: '#5ee0d0', done: false },
  { id: 'read', title: 'Чтение', emoji: '📚', current: 21, goal: 30, color: '#b98cf5', done: false },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', title: 'Вытащить бельё из стирки', icon: 'washing-machine', done: false },
  { id: 't2', title: 'Помыть посуду', icon: 'silverware-clean', done: true },
  { id: 't3', title: 'Полить цветы', icon: 'flower', done: true },
];

// Порядок кружков в верхней карточке (null — место кружка «Дела»)
const RING_ORDER = ['clean', 'hygiene', 'run', null, 'water', 'read'];

/* ---------- Кружок с прогрессом ---------- */

function Ring(props: { value: number; text: string; label: string; color: string }) {
  const size = 66;
  const stroke = 7;
  const r = (size - stroke) / 2;
  const length = 2 * Math.PI * r;

  return (
    <View style={styles.ringItem}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle cx={size / 2} cy={size / 2} r={r} stroke="#fff" strokeWidth={stroke} fill="#262626" />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={props.color}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={`${length} ${length}`}
            strokeDashoffset={length * (1 - Math.min(props.value, 1))}
            rotation={-90}
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>
        <View style={styles.ringCenter}>
          <Text style={styles.ringText}>{props.text}</Text>
        </View>
      </View>
      <View style={styles.ringLabelBox}>
        <Text style={styles.ringLabel} numberOfLines={1}>
          {props.label.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

/* ---------- Кнопка отметки ---------- */

function CheckButton({ size, done, onPress }: { size: number; done: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      style={({ pressed }) => [
        styles.check,
        { width: size, height: size, borderRadius: size / 2 },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name="checkmark" size={size * 0.6} color="#fff" />
    </Pressable>
  );
}

/* ---------- Карточки ---------- */

function HabitCard({ habit, onToggle }: { habit: Habit; onToggle: () => void }) {
  const percent = Math.min(habit.current / habit.goal, 1) * 100;

  return (
    <View style={[styles.cardOuter, habit.done && styles.cardDone]}>
      <View style={[styles.cardInner, styles.habitInner]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{habit.emoji}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.habitTitle}>{habit.title}</Text>
          <View style={styles.progressRow}>
            <Text style={styles.progressText}>Прогресс</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${percent}%` }]} />
            </View>
            <Text style={styles.progressCount}>
              {habit.current}/{habit.goal}
            </Text>
          </View>
        </View>
        <CheckButton size={36} done={habit.done} onPress={onToggle} />
      </View>
    </View>
  );
}

function TaskCard({ task, onToggle }: { task: Task; onToggle: () => void }) {
  return (
    <View style={[styles.cardOuter, task.done && styles.cardDone]}>
      <View style={[styles.cardInner, styles.taskInner]}>
        <MaterialCommunityIcons name={task.icon} size={28} color="#fff" />
        <Text style={styles.taskTitle}>{task.title}</Text>
        <CheckButton size={28} done={task.done} onPress={onToggle} />
      </View>
    </View>
  );
}

/* ---------- Блок «Активные» / «Завершённые» ---------- */

function Section(props: {
  title: string;
  habits: Habit[];
  tasks: Task[];
  onToggleHabit: (id: string) => void;
  onToggleTask: (id: string) => void;
}) {
  const empty = props.habits.length === 0 && props.tasks.length === 0;

  return (
    <View>
      <Text style={styles.sectionTitle}>{props.title}</Text>
      {empty && <Text style={styles.empty}>Пока ничего нет</Text>}

      {props.habits.length > 0 && <Text style={styles.subTitle}>Привычки</Text>}
      {props.habits.map((h) => (
        <HabitCard key={h.id} habit={h} onToggle={() => props.onToggleHabit(h.id)} />
      ))}

      {props.tasks.length > 0 && <Text style={styles.subTitle}>Дела</Text>}
      {props.tasks.map((t) => (
        <TaskCard key={t.id} task={t} onToggle={() => props.onToggleTask(t.id)} />
      ))}
    </View>
  );
}

/* ---------- Главная страница ---------- */

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'active', label: 'Активные' },
  { key: 'done', label: 'Завершённые' },
  { key: 'all', label: 'Всё' },
];

function HomeContent(props: {
  habits: Habit[];
  tasks: Task[];
  onToggleHabit: (id: string) => void;
  onToggleTask: (id: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const { habits, tasks } = props;
  const doneTasks = tasks.filter((t) => t.done).length;

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.homeContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Кружки: листаются горизонтально */}
      <View style={styles.ringsCard}>
        <Stars stars={CARD_STARS} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ringsContent}>
          {RING_ORDER.map((id) => {
            if (id === null) {
              return (
                <Ring
                  key="tasks"
                  value={tasks.length ? doneTasks / tasks.length : 0}
                  text={`${doneTasks}/${tasks.length}`}
                  label="Дела"
                  color="#5cb4f0"
                />
              );
            }
            const habit = habits.find((h) => h.id === id);
            if (!habit) return null;
            const value = habit.current / habit.goal;
            return (
              <Ring
                key={habit.id}
                value={value}
                text={`${Math.round(Math.min(value, 1) * 100)}%`}
                label={habit.title}
                color={habit.color}
              />
            );
          })}
        </ScrollView>
      </View>

      {/* Фильтр */}
      <View style={styles.filters}>
        {FILTERS.map((f) => {
          const selected = filter === f.key;
          return (
            <Pressable
              key={f.key}
              onPress={() => setFilter(f.key)}
              style={[styles.filterButton, selected && styles.filterSelected]}
            >
              <Text style={[styles.filterText, selected && styles.filterTextSelected]}>{f.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {filter !== 'done' && (
        <Section
          title="Активные"
          habits={habits.filter((h) => !h.done)}
          tasks={tasks.filter((t) => !t.done)}
          onToggleHabit={props.onToggleHabit}
          onToggleTask={props.onToggleTask}
        />
      )}
      {filter !== 'active' && (
        <Section
          title="Завершённые"
          habits={habits.filter((h) => h.done)}
          tasks={tasks.filter((t) => t.done)}
          onToggleHabit={props.onToggleHabit}
          onToggleTask={props.onToggleTask}
        />
      )}
    </ScrollView>
  );
}

export default function HomeScreen() {
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  // Отметка: активная -> завершённая (+1 к прогрессу), повторное нажатие отменяет
  const toggleHabit = (id: string) =>
    setHabits((list) =>
      list.map((h) => (h.id === id ? { ...h, done: !h.done, current: h.current + (h.done ? -1 : 1) } : h)),
    );

  const toggleTask = (id: string) =>
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <View style={styles.screen}>
      <Stars stars={SCREEN_STARS} />
      <HomeContent habits={habits} tasks={tasks} onToggleHabit={toggleHabit} onToggleTask={toggleTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: '#090909' },
  homeContent: { paddingHorizontal: 25, paddingBottom: 24 },
  ringsCard: {
    marginTop: 22,
    height: 142,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#ddd',
    backgroundColor: '#232323',
    overflow: 'hidden',
  },
  ringsContent: { paddingHorizontal: 12, alignItems: 'center', gap: 8 },
  ringItem: { width: 76, alignItems: 'center' },
  ringCenter: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  ringText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  ringLabelBox: {
    marginTop: 8,
    width: 68,
    paddingVertical: 5,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#fff',
    backgroundColor: '#111',
    alignItems: 'center',
  },
  ringLabel: { color: '#fff', fontSize: 10, fontWeight: '800', fontStyle: 'italic' },

  filters: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 22 },
  filterButton: {
    paddingHorizontal: 10,
    height: 33,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#3b3b3b',
    justifyContent: 'center',
  },
  filterSelected: { backgroundColor: '#fff' },
  filterText: { color: '#fff', fontSize: 14 },
  filterTextSelected: { color: '#000' },

  sectionTitle: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 18, marginLeft: 6 },
  subTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 14, marginLeft: 6 },
  empty: { color: '#888', fontSize: 15, marginTop: 10, marginLeft: 6 },

  cardOuter: {
    marginTop: 8,
    padding: 5,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#fff',
    backgroundColor: '#090909',
  },
  cardDone: { opacity: 0.35 },
  cardInner: { flexDirection: 'row', alignItems: 'center', borderRadius: 11, backgroundColor: '#3b3b3b' },
  habitInner: { padding: 10, paddingRight: 14, gap: 8 },
  taskInner: { paddingHorizontal: 10, paddingVertical: 7, gap: 10 },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 30 },
  habitTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  progressText: { color: '#fff', fontSize: 14 },
  progressTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: '#aaa', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#128a12' },
  progressCount: { color: '#fff', fontSize: 9 },
  taskTitle: { flex: 1, color: '#fff', fontSize: 13 },

  check: { borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.5 },

});