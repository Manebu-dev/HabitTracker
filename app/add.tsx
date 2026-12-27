import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FormSection from '../components/FormSection';
import StarBackground from '../components/StarBackground';
import ToggleSwitch from '../components/ToggleSwitch';
import { useItems, type TaskIcon } from '../store/ItemsContext';

/* ---------- Типы ---------- */

type SwitchRowProps = {
  title: string;
  value: boolean;
  onChange: (value: boolean) => void;
  style?: any;
};

type FormInputProps = {
  title: string;
  value: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
};

type SelectButtonProps = {
  title: string;
  selected: boolean;
  onPress: () => void;
  style?: any;
  textStyle?: any;
};

/* ---------- Данные ---------- */

const EMOJIS = ['🏃', '🎨', '🏋️', '🍎', '📅', '🧰'];

const WEEK_DAYS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

const REMINDERS = ['Нет', 'За час', 'За 2 часа'];

const ICONS = [
  'weather-sunset',
  'emoticon-happy-outline',
  'pot-steam',
  'weather-cloudy',
  'timer-outline',
  'tire',
  'washing-machine',
] as const;

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

/* ---------- Строка с переключателем ---------- */

function SwitchRow({
  title,
  value,
  onChange,
  style,
}: SwitchRowProps) {
  return (
    <View style={[styles.switchRow, style]}>
      <Text style={styles.rowTitle}>{title}</Text>
      <ToggleSwitch value={value} onChange={onChange} />
    </View>
  );
}

/* ---------- Поле ввода ---------- */

function FormInput({
  title,
  value,
  onChangeText,
  multiline = false,
  placeholder = '',
  keyboardType = 'default',
}: FormInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{title}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#777"
        multiline={multiline}
        keyboardType={keyboardType}
        style={[
          styles.input,
          multiline && styles.descriptionInput,
        ]}
      />
    </View>
  );
}

/* ---------- Кнопка выбора ---------- */

function SelectButton({
  title,
  selected,
  onPress,
  style,
  textStyle,
}: SelectButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.selectButton,
        selected && styles.selectButtonActive,
        style,
      ]}
    >
      <Text
        style={[
          styles.selectText,
          selected && styles.selectTextActive,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

/* ---------- Экран создания и редактирования ---------- */

export default function AddScreen() {
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams<{ id?: string }>();

  const habitId = Array.isArray(id) ? id[0] : id;

  const {
    habits,
    addHabit,
    addTask,
    updateHabit,
    deleteHabit,
  } = useItems();

  const editingHabit = habits.find(
    (habit) => habit.id === habitId
  );

  const isEditing = !!habitId;

  // Что создаём: привычку или дело
  const [type, setType] = useState<'habit' | 'task'>('habit');

  // Основная информация
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Эмодзи
  const [emojiEnabled, setEmojiEnabled] = useState(true);
  const [selectedEmoji, setSelectedEmoji] = useState('🏃');
  const [customEmoji, setCustomEmoji] = useState('');

  // Повторение
  const [repeatEnabled, setRepeatEnabled] = useState(true);
  const [weeklyEnabled, setWeeklyEnabled] = useState(true);
  const [monthlyEnabled, setMonthlyEnabled] = useState(true);

  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  // Отдельная дата
  const [dateEnabled, setDateEnabled] = useState(false);
  const [dateValue, setDateValue] = useState('');

  // Цель
  const [percentEnabled, setPercentEnabled] = useState(true);
  const [goal, setGoal] = useState('30');

  // Дело: иконка
  const [iconEnabled, setIconEnabled] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<string>(ICONS[0]);

  // Дело: дата
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // Напоминания
  const [reminder, setReminder] = useState('Нет');
  const [time, setTime] = useState('');

  /* ---------- Заполнение формы при редактировании ---------- */

  useEffect(() => {
    if (!editingHabit) return;

    const habitEmoji = editingHabit.emoji || '✅';
    const isPresetEmoji = EMOJIS.includes(habitEmoji);

    const days = editingHabit.weekDays ?? [];
    const monthDay = editingHabit.monthDay ?? null;

    setType('habit');
    setName(editingHabit.title);
    setDescription(editingHabit.description ?? '');

    setEmojiEnabled(habitEmoji !== '✅');
    setSelectedEmoji(isPresetEmoji ? habitEmoji : '');
    setCustomEmoji(
      isPresetEmoji || habitEmoji === '✅' ? '' : habitEmoji
    );

    setSelectedDays(days);
    setSelectedDate(monthDay);

    // Состояния переключателей восстанавливаются по сохранённому расписанию
    setWeeklyEnabled(days.length > 0);
    setMonthlyEnabled(monthDay !== null);
    setRepeatEnabled(days.length > 0 || monthDay !== null);

    setDateEnabled(!!editingHabit.date);
    setDateValue(
      editingHabit.date
        ? editingHabit.date.split('-').reverse().join('.')
        : ''
    );

    setPercentEnabled(editingHabit.showPercent);
    setGoal(String(editingHabit.goal));

    setReminder(editingHabit.reminder ?? 'Нет');
    setTime(editingHabit.time ?? '');
  }, [editingHabit?.id]);

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  /* ---------- Календарь ---------- */

  const changeMonth = (step: number) => {
    const date = new Date(year, month + step, 1);

    setMonth(date.getMonth());
    setYear(date.getFullYear());
    setSelectedDay(null);
  };

  const changeYear = (step: number) => {
    setYear((value) => value + step);
    setSelectedDay(null);
  };

  /* ---------- Переключение дней недели ---------- */

  const toggleDay = (day: string) => {
    setSelectedDays((days) =>
      days.includes(day)
        ? days.filter((item) => item !== day)
        : [...days, day]
    );
  };

  /* ---------- Сброс формы ---------- */

  const resetForm = () => {
    setType('habit');
    setName('');
    setDescription('');

    setEmojiEnabled(true);
    setSelectedEmoji('🏃');
    setCustomEmoji('');

    setRepeatEnabled(true);
    setWeeklyEnabled(true);
    setMonthlyEnabled(true);

    setSelectedDays([]);
    setSelectedDate(null);

    setDateEnabled(false);
    setDateValue('');

    setPercentEnabled(true);
    setGoal('30');

    setIconEnabled(false);
    setSelectedIcon(ICONS[0]);

    setSelectedDay(null);

    setReminder('Нет');
    setTime('');
  };

  /* ---------- Сохранение ---------- */

  const handleSave = () => {
    const title = name.trim();

    if (!title) {
      Alert.alert(
        'Ошибка',
        type === 'habit'
          ? 'Введите название привычки'
          : 'Введите название дела'
      );
      return;
    }

    // Если передан id, но привычка не найдена, не создаём новую
    if (isEditing && !editingHabit) {
      Alert.alert('Ошибка', 'Не удалось найти эту привычку');
      return;
    }

    // Проверка времени
    if (time) {
      const [h, m] = time.split(':').map(Number);

      if (
        !/^\d{2}:\d{2}$/.test(time) ||
        h > 23 ||
        m > 59
      ) {
        Alert.alert(
          'Ошибка',
          'Введите время в формате ЧЧ:ММ, например 16:00'
        );
        return;
      }
    }

    if (reminder !== 'Нет' && !time) {
      Alert.alert(
        'Ошибка',
        'Укажите время, чтобы получить напоминание'
      );
      return;
    }

    // Отдельная дата привычки
    let habitDate: string | null = null;

    if (type === 'habit' && dateEnabled && dateValue) {
      const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(dateValue);

      const parsed = match
        ? new Date(
            Number(match[3]),
            Number(match[2]) - 1,
            Number(match[1])
          )
        : null;

      if (
        !match ||
        !parsed ||
        parsed.getDate() !== Number(match[1]) ||
        parsed.getMonth() !== Number(match[2]) - 1
      ) {
        Alert.alert(
          'Ошибка',
          'Введите дату в формате ДД.ММ.ГГГГ, например 24.12.2026'
        );
        return;
      }

      habitDate = `${match[3]}-${match[2]}-${match[1]}`;
    }

    if (type === 'habit') {
      const goalNumber = parseInt(goal, 10);

      const habitData = {
        title,
        emoji: emojiEnabled
          ? customEmoji.trim() || selectedEmoji || '✅'
          : '✅',
        goal: goalNumber > 0 ? goalNumber : 30,
        showPercent: percentEnabled,
        description: description.trim(),
        reminder,
        time: time || null,
        weekDays:
          repeatEnabled && weeklyEnabled
            ? selectedDays
            : [],
        monthDay:
          repeatEnabled && monthlyEnabled
            ? selectedDate
            : null,
        date: habitDate,
      };

      if (editingHabit) {
        // Изменяем существующую привычку
        updateHabit(editingHabit.id, habitData);
      } else {
        // Создаём новую привычку
        addHabit(habitData);
      }
    } else {
      const date =
        selectedDay === null
          ? null
          : `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;

      addTask({
        title,
        icon: (
          iconEnabled
            ? selectedIcon
            : 'checkbox-marked-circle-outline'
        ) as TaskIcon,
        description: description.trim(),
        reminder,
        time: time || null,
        date,
      });
    }

    resetForm();
    router.replace('/');
  };

  /* ---------- Удаление привычки ---------- */

  const handleDelete = () => {
    if (!editingHabit) return;

    Alert.alert(
      'Удалить привычку?',
      `Привычка «${editingHabit.title}» будет удалена без возможности восстановления.`,
      [
        {
          text: 'Отмена',
          style: 'cancel',
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => {
            deleteHabit(editingHabit.id);
            router.replace('/');
          },
        },
      ]
    );
  };

  /* ---------- Интерфейс ---------- */

  return (
    <StarBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 6 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ---------- Шапка ---------- */}

        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back-circle-outline"
              size={38}
              color="#fff"
            />
          </Pressable>

          <Text style={styles.headerTitle}>
            {isEditing ? 'Редактировать' : 'Создать'}
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* ---------- Привычка / Дело ---------- */}

        {!isEditing && (
          <View style={styles.typeTabs}>
            <SelectButton
              title="Привычка"
              selected={type === 'habit'}
              onPress={() => setType('habit')}
              style={styles.typeButton}
              textStyle={styles.typeText}
            />

            <SelectButton
              title="Дело"
              selected={type === 'task'}
              onPress={() => setType('task')}
              style={styles.typeButton}
              textStyle={styles.typeText}
            />
          </View>
        )}

        {/* ---------- Название ---------- */}

        <FormInput
          title="Название"
          value={name}
          onChangeText={setName}
        />

        {/* ---------- Описание ---------- */}

        <FormInput
          title="Описание"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        {type === 'habit' ? (
          <>
            {/* ---------- Эмодзи ---------- */}

            <FormSection>
              <SwitchRow
                title="Эмодзи"
                value={emojiEnabled}
                onChange={setEmojiEnabled}
                style={styles.sectionHeader}
              />

              {emojiEnabled && (
                <View style={styles.emojiContent}>
                  <View style={styles.emojiList}>
                    {EMOJIS.map((emoji) => (
                      <Pressable
                        key={emoji}
                        onPress={() => {
                          setSelectedEmoji(emoji);
                          setCustomEmoji('');
                        }}
                        style={[
                          styles.emojiButton,
                          selectedEmoji === emoji &&
                            !customEmoji &&
                            styles.emojiSelected,
                        ]}
                      >
                        <Text style={styles.emojiText}>
                          {emoji}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <View style={styles.customEmojiRow}>
                    <Text style={styles.customEmojiTitle}>
                      Свой:
                    </Text>

                    <TextInput
                      value={customEmoji}
                      onChangeText={(value) => {
                        setCustomEmoji(value);
                        if (value) setSelectedEmoji('');
                      }}
                      placeholder="введите текст"
                      placeholderTextColor="#777"
                      style={styles.customEmojiInput}
                    />
                  </View>
                </View>
              )}
            </FormSection>

            {/* ---------- Повторение ---------- */}

            <FormSection style={styles.layer3}>
              <SwitchRow
                title="Повторение"
                value={repeatEnabled}
                onChange={setRepeatEnabled}
                style={styles.sectionHeader}
              />
            </FormSection>

            {repeatEnabled && (
              <>
                {/* Еженедельно */}

                <FormSection attached style={styles.layer2}>
                  <SwitchRow
                    title="Еженедельно"
                    value={weeklyEnabled}
                    onChange={setWeeklyEnabled}
                    style={styles.sectionHeader}
                  />

                  {weeklyEnabled && (
                    <View style={styles.weekDays}>
                      {WEEK_DAYS.map((day) => (
                        <SelectButton
                          key={day}
                          title={day}
                          selected={selectedDays.includes(day)}
                          onPress={() => toggleDay(day)}
                          style={styles.dayButton}
                        />
                      ))}
                    </View>
                  )}
                </FormSection>

                {/* Ежемесячно */}

                <FormSection attached style={styles.layer1}>
                  <SwitchRow
                    title="Ежемесячно"
                    value={monthlyEnabled}
                    onChange={setMonthlyEnabled}
                    style={styles.sectionHeader}
                  />

                  {monthlyEnabled && (
                    <View style={styles.calendar}>
                      {Array.from(
                        { length: 31 },
                        (_, index) => index + 1
                      ).map((day) => (
                        <SelectButton
                          key={day}
                          title={String(day)}
                          selected={selectedDate === day}
                          onPress={() =>
                            setSelectedDate(
                              selectedDate === day ? null : day
                            )
                          }
                          style={styles.calendarDay}
                        />
                      ))}
                    </View>
                  )}
                </FormSection>
              </>
            )}

            {/* ---------- Отдельная дата ---------- */}

            <FormSection attached={repeatEnabled}>
              <SwitchRow
                title="Дата"
                value={dateEnabled}
                onChange={setDateEnabled}
                style={styles.sectionHeader}
              />

              {dateEnabled && (
                <View style={styles.dateContent}>
                  <TextInput
                    value={dateValue}
                    onChangeText={(value) => {
                      const digits = value.replace(/\D/g, '').slice(0, 8);

                      const parts = [
                        digits.slice(0, 2),
                        digits.slice(2, 4),
                        digits.slice(4),
                      ];

                      setDateValue(parts.filter(Boolean).join('.'));
                    }}
                    keyboardType="numeric"
                    maxLength={10}
                    placeholder="ДД.ММ.ГГГГ"
                    placeholderTextColor="#777"
                    style={styles.dateInput}
                  />
                </View>
              )}
            </FormSection>

            {/* ---------- Цель ---------- */}

            <FormSection style={styles.goalSection}>
              <SwitchRow
                title={'Показывать\nпроцент\nвыполнения'}
                value={percentEnabled}
                onChange={setPercentEnabled}
                style={styles.goalHeader}
              />

              <View style={styles.goalRow}>
                <Text style={styles.goalLabel}>Цель:</Text>

                <TextInput
                  value={goal}
                  onChangeText={setGoal}
                  keyboardType="numeric"
                  placeholder="…"
                  placeholderTextColor="#888"
                  style={styles.goalInput}
                />

                <Text style={styles.goalLabel}>
                  выполнений
                </Text>
              </View>
            </FormSection>
          </>
        ) : (
          <>
            {/* ---------- Иконка ---------- */}

            <FormSection style={styles.layer2}>
              <SwitchRow
                title="Иконка"
                value={iconEnabled}
                onChange={setIconEnabled}
                style={styles.sectionHeader}
              />
            </FormSection>

            <FormSection attached style={styles.layer1}>
              <View style={styles.iconList}>
                {ICONS.map((icon) => {
                  const selected = selectedIcon === icon;

                  return (
                    <Pressable
                      key={icon}
                      onPress={() => {
                        setSelectedIcon(icon);
                        setIconEnabled(true);
                      }}
                      style={[
                        styles.iconButton,
                        selected && styles.iconSelected,
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={icon}
                        size={26}
                        color={selected ? '#111' : '#fff'}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </FormSection>

            {/* ---------- Дата дела ---------- */}

            <FormSection style={styles.layer2}>
              <View style={[styles.sectionHeader, styles.titleOnly]}>
                <Text style={styles.rowTitle}>Дата</Text>
              </View>
            </FormSection>

            <FormSection attached>
              <View style={styles.monthRow}>
                <Pressable
                  onPress={() => changeMonth(-1)}
                  hitSlop={8}
                >
                  <Text style={styles.arrow}>‹</Text>
                </Pressable>

                <Text style={styles.monthText}>
                  {MONTHS[month]}
                </Text>

                <Pressable
                  onPress={() => changeMonth(1)}
                  hitSlop={8}
                >
                  <Text style={styles.arrow}>›</Text>
                </Pressable>

                <View style={styles.monthGap} />

                <Pressable
                  onPress={() => changeYear(-1)}
                  hitSlop={8}
                >
                  <Text style={styles.arrow}>‹</Text>
                </Pressable>

                <Text style={styles.monthText}>{year}</Text>

                <Pressable
                  onPress={() => changeYear(1)}
                  hitSlop={8}
                >
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              </View>

              <View style={styles.calendar}>
                {Array.from(
                  { length: daysInMonth },
                  (_, i) => i + 1
                ).map((day) => (
                  <SelectButton
                    key={day}
                    title={String(day)}
                    selected={selectedDay === day}
                    onPress={() => setSelectedDay(day)}
                    style={styles.calendarDay}
                  />
                ))}
              </View>
            </FormSection>
          </>
        )}

        {/* ---------- Время ---------- */}

        <View style={styles.timeSection}>
          <Text style={styles.reminderTitle}>Время</Text>

          <TextInput
            value={time}
            onChangeText={(value) => {
              const digits = value.replace(/\D/g, '').slice(0, 4);

              setTime(
                digits.length > 2
                  ? `${digits.slice(0, 2)}:${digits.slice(2)}`
                  : digits
              );
            }}
            placeholder="ЧЧ:ММ"
            placeholderTextColor="#777"
            keyboardType="numeric"
            maxLength={5}
            style={styles.timeInput}
          />
        </View>

        {/* ---------- Напоминания ---------- */}

        <View style={styles.reminderSection}>
          <Text style={styles.reminderTitle}>
            Напомнить
          </Text>

          <View style={styles.reminderOptions}>
            {REMINDERS.map((item) => (
              <SelectButton
                key={item}
                title={item}
                selected={reminder === item}
                onPress={() => setReminder(item)}
                style={styles.reminderButton}
                textStyle={styles.reminderText}
              />
            ))}
          </View>
        </View>

        {/* ---------- Сохранить ---------- */}

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.saveText}>
            {isEditing ? 'Сохранить изменения' : 'Сохранить'}
          </Text>
        </Pressable>

        {/* ---------- Удалить привычку ---------- */}

        <Pressable
          onPress={handleDelete}
          disabled={!editingHabit}
          style={({ pressed }) => [
            styles.deleteButton,
            !editingHabit && styles.deleteButtonDisabled,
            pressed && editingHabit && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.deleteText,
              !editingHabit && styles.deleteTextDisabled,
            ]}
          >
            Удалить привычку
          </Text>
        </Pressable>
      </ScrollView>
    </StarBackground>
  );
}

/* ---------- Стили ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  titleOnly: {
    justifyContent: 'center',
    paddingLeft: 18,
  },

  /* Дело: иконки */

  iconList: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  iconButton: {
    flex: 1,
    maxWidth: 38,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#999',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconSelected: {
    backgroundColor: '#fff',
    borderColor: '#fff',
  },

  /* Дело: месяц и год */

  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 9,
  },

  arrow: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    paddingHorizontal: 5,
    lineHeight: 26,
  },

  monthText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },

  monthGap: {
    width: 14,
  },

  /* Порядок наложения блоков */

  layer3: { zIndex: 3 },
  layer2: { zIndex: 2 },
  layer1: { zIndex: 1 },

  /* Шапка */

  header: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  backButton: {
    width: 44,
    alignItems: 'flex-start',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  headerSpace: {
    width: 44,
  },

  /* Переключение типа */

  typeTabs: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 20,
  },

  typeButton: {
    flex: 1,
    height: 28,
    borderRadius: 8,
  },

  typeText: {
    fontSize: 14,
  },

  /* Поля ввода */

  inputGroup: {
    marginBottom: 26,
  },

  inputLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },

  input: {
    height: 43,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 14,
    backgroundColor: 'rgba(30,30,30,0.65)',
    paddingHorizontal: 14,
    color: '#fff',
    fontSize: 16,
  },

  descriptionInput: {
    height: 62,
    textAlignVertical: 'top',
    paddingTop: 10,
  },

  /* Кнопки выбора */

  selectButton: {
    height: 28,
    minWidth: 30,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#292929',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  selectButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#fff',
  },

  selectText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  selectTextActive: {
    color: '#111',
  },

  /* Переключатели */

  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 18,
    paddingRight: 7,
    minHeight: 28,
  },

  rowTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  sectionHeader: {
    minHeight: 28,
  },

  /* Эмодзи */

  emojiContent: {
    paddingTop: 12,
    paddingLeft: 22,
    paddingBottom: 2,
  },

  emojiList: {
    flexDirection: 'row',
    gap: 6,
  },

  emojiButton: {
    width: 34,
    height: 34,
    borderRadius: 6,
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#777',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emojiSelected: {
    borderColor: '#fff',
    backgroundColor: '#fff',
  },

  emojiText: {
    fontSize: 20,
  },

  customEmojiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 8,
  },

  customEmojiTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  customEmojiInput: {
    width: 110,
    color: '#fff',
    fontSize: 11,
    paddingVertical: 2,
    borderBottomWidth: 0.5,
    borderBottomColor: '#999',
  },

  /* Дни недели */

  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 8,
  },

  dayButton: {
    width: 33,
    height: 28,
    minWidth: 0,
    paddingHorizontal: 0,
  },

  /* Календарь */

  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 6,
    columnGap: 7,
    rowGap: 10,
  },

  calendarDay: {
    width: 33,
    height: 29,
    minWidth: 0,
    paddingHorizontal: 0,
    borderRadius: 6,
  },

  /* Дата */

  dateContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 6,
  },

  dateInput: {
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#aaa',
    color: '#fff',
    paddingHorizontal: 12,
    fontSize: 14,
  },

  /* Цель */

  goalSection: {
    paddingVertical: 12,
  },

  goalHeader: {
    minHeight: 54,
  },

  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    marginTop: 8,
    gap: 6,
  },

  goalLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  goalInput: {
    width: 46,
    color: '#fff',
    fontSize: 15,
    padding: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    textAlign: 'center',
  },

  /* Время */

  timeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingHorizontal: 25,
  },

  timeInput: {
    width: 72,
    height: 30,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    backgroundColor: 'rgba(30,30,30,0.65)',
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    padding: 0,
  },

  /* Напоминания */

  reminderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 18,
    paddingHorizontal: 25,
  },

  reminderTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  reminderOptions: {
    flexDirection: 'row',
  },

  reminderButton: {
    height: 22,
    minWidth: 62,
    paddingHorizontal: 6,
    borderRadius: 11,
    marginLeft: -1,
  },

  reminderText: {
    fontSize: 12,
  },

  /* Сохранение */

  saveButton: {
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    backgroundColor: '#414141',
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },

  /* Удаление */

  deleteButton: {
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e05b5b',
    backgroundColor: 'rgba(120, 35, 35, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  deleteButtonDisabled: {
    borderColor: '#555',
    backgroundColor: '#292929',
  },

  deleteText: {
    color: '#ff7777',
    fontSize: 15,
    fontWeight: '800',
  },

  deleteTextDisabled: {
    color: '#777',
  },

  pressed: {
    opacity: 0.6,
  },
});