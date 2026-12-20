import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FormSection from '../components/FormSection';
import StarBackground from '../components/StarBackground';
import ToggleSwitch from '../components/ToggleSwitch';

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

const WEEK_DAYS = [
  'пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс',
];

const REMINDERS = ['Нет', 'За час', 'За 2 часа'];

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

/* ---------- Экран создания ---------- */

export default function AddScreen() {
  const insets = useSafeAreaInsets();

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

  const [selectedDays, setSelectedDays] = useState<string[]>([
    'пн', 'вт', 'ср', 'чт', 'пт',
  ]);

  const [selectedDate, setSelectedDate] = useState(1);

  // Отдельная дата
  const [dateEnabled, setDateEnabled] = useState(false);
  const [dateValue, setDateValue] = useState('');

  // Цель
  const [percentEnabled, setPercentEnabled] = useState(true);
  const [goal, setGoal] = useState('30');

  // Напоминания
  const [reminder, setReminder] = useState('Нет');

  // Переключение дней недели
  const toggleDay = (day: string) => {
    setSelectedDays((days) =>
      days.includes(day)
        ? days.filter((item) => item !== day)
        : [...days, day]
    );
  };

  // Сохранение
  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Введите название привычки');
      return;
    }

    Alert.alert(
      'Сохранение',
      `Привычка «${name}» готова к сохранению!`,
      [
        {
          text: 'ОК',
          onPress: () => router.back(),
        },
      ]
    );
  };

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

          <Text style={styles.headerTitle}>Создать</Text>

          <View style={styles.headerSpace} />
        </View>

        {/* ---------- Привычка / Дело ---------- */}

        <View style={styles.typeTabs}>
          <SelectButton
            title="Привычка"
            selected={true}
            onPress={() => {}}
            style={styles.typeButton}
            textStyle={styles.typeText}
          />

          <SelectButton
            title="Дело"
            selected={false}
            onPress={() => router.replace('/add-task')}
            style={styles.typeButton}
            textStyle={styles.typeText}
          />
        </View>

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
        {/* Блоки внутри «приклеены» друг к другу (attached), */}
        {/* zIndex задаёт, чья рамка лежит сверху */}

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
                      onPress={() => setSelectedDate(day)}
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
                onChangeText={setDateValue}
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
            Сохранить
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

  // Порядок наложения «приклеенных» блоков
  layer3: { zIndex: 3 },
  layer2: { zIndex: 2 },
  layer1: { zIndex: 1 },

  // Шапка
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

  // Переключение типа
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

  // Поля ввода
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

  // Кнопки выбора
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

  // Переключатели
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

  // Эмодзи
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

  // Дни недели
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

  // Календарь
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

  // Дата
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

  // Цель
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

  // Напоминания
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

  // Сохранение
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

  pressed: {
    opacity: 0.6,
  },

});