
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
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

/* ---------- Экран создания ---------- */

export default function AddScreen() {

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
        contentContainerStyle={styles.content}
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
              size={29}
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
          />

          <SelectButton
            title="Дело"
            selected={false}
            onPress={() =>
              Alert.alert(
                'Создание дела',
                'Окно создания дела будет добавлено отдельно.'
              )
            }
            style={styles.typeButton}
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
                  placeholder="Введите текст"
                  placeholderTextColor="#777"
                  style={styles.customEmojiInput}
                />
              </View>

            </View>
          )}

        </FormSection>

        {/* ---------- Повторение ---------- */}

        <FormSection>

          <SwitchRow
            title="Повторение"
            value={repeatEnabled}
            onChange={setRepeatEnabled}
            style={styles.sectionHeader}
          />

          {repeatEnabled && (
            <View>

              {/* Еженедельно */}

              <SwitchRow
                title="Еженедельно"
                value={weeklyEnabled}
                onChange={setWeeklyEnabled}
                style={styles.innerSwitch}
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

              {/* Ежемесячно */}

              <SwitchRow
                title="Ежемесячно"
                value={monthlyEnabled}
                onChange={setMonthlyEnabled}
                style={styles.innerSwitch}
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

            </View>
          )}

        </FormSection>

        {/* ---------- Отдельная дата ---------- */}

        <FormSection>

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
              placeholder="____"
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
    paddingHorizontal: 8,
    paddingTop: 5,
    paddingBottom: 25,
  },

  // Шапка
  header: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  backButton: {
    width: 35,
    alignItems: 'flex-start',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  headerSpace: {
    width: 35,
  },

  // Переключение типа
  typeTabs: {
    flexDirection: 'row',
    gap: 3,
    marginBottom: 14,
  },

  typeButton: {
    flex: 1,
    height: 19,
    borderRadius: 7,
  },

  // Поля ввода
  inputGroup: {
    marginBottom: 17,
  },

  inputLabel: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 7,
  },

  input: {
    height: 27,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 11,
    backgroundColor: 'rgba(30,30,30,0.65)',
    paddingHorizontal: 10,
    color: '#fff',
    fontSize: 13,
  },

  descriptionInput: {
    height: 39,
    textAlignVertical: 'top',
    paddingTop: 8,
  },

  // Кнопки выбора
  selectButton: {
    height: 23,
    minWidth: 25,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#888',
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
    fontSize: 10,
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
    paddingHorizontal: 19,
    minHeight: 34,
  },

  rowTitle: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  sectionHeader: {
    minHeight: 30,
  },

  innerSwitch: {
    minHeight: 30,
    paddingHorizontal: 19,
  },

  // Эмодзи
  emojiContent: {
    paddingHorizontal: 21,
    paddingBottom: 8,
  },

  emojiList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
    marginTop: 3,
  },

  emojiButton: {
    width: 24,
    height: 24,
    borderRadius: 5,
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#777',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emojiSelected: {
    borderColor: '#fff',
    backgroundColor: '#555',
  },

  emojiText: {
    fontSize: 16,
  },

  customEmojiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    gap: 8,
  },

  customEmojiTitle: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  customEmojiInput: {
    flex: 1,
    color: '#fff',
    fontSize: 9,
    paddingVertical: 2,
    borderBottomWidth: 0.5,
    borderBottomColor: '#777',
  },

  // Дни недели
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    paddingBottom: 10,
    gap: 5,
  },

  dayButton: {
    flex: 1,
    height: 22,
    paddingHorizontal: 0,
  },

  // Календарь
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 22,
    paddingTop: 3,
    paddingBottom: 11,
    columnGap: 5,
    rowGap: 5,
  },

  calendarDay: {
    width: '12.3%',
    height: 22,
    paddingHorizontal: 0,
    borderRadius: 4,
  },

  // Дата
  dateContent: {
    paddingHorizontal: 19,
    paddingBottom: 9,
  },

  dateInput: {
    height: 29,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#888',
    color: '#fff',
    paddingHorizontal: 10,
    fontSize: 11,
  },

  // Цель
  goalSection: {
    paddingVertical: 5,
  },

  goalHeader: {
    minHeight: 52,
  },

  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 19,
    paddingBottom: 9,
    gap: 5,
  },

  goalLabel: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  goalInput: {
    minWidth: 30,
    color: '#fff',
    fontSize: 11,
    padding: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#888',
    textAlign: 'center',
  },

  // Напоминания
  reminderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9,
    marginBottom: 14,
    paddingHorizontal: 15,
  },

  reminderTitle: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  reminderOptions: {
    flexDirection: 'row',
    gap: 3,
  },

  reminderButton: {
    height: 18,
    minWidth: 40,
    paddingHorizontal: 5,
    borderRadius: 8,
  },

  // Сохранение
  saveButton: {
    height: 25,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#414141',
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  pressed: {
    opacity: 0.6,
  },

});
