import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FormSection from '../components/FormSection';
import StarBackground from '../components/StarBackground';
import { SwitchRow, FormInput, SelectButton } from '../components/FormControls';

/* ---------- Данные ---------- */

// Значки для дела (имена из MaterialCommunityIcons — можно заменить любые)
const ICONS = [
  'weather-sunset',
  'emoticon-happy-outline',
  'pot-steam',
  'weather-cloudy',
  'timer-outline',
  'tire',
  'washing-machine',
] as const;

const REMINDERS = ['Нет', 'За час', 'За 2 часа'];

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

/* ---------- Экран создания дела ---------- */

export default function AddTaskScreen() {
  const insets = useSafeAreaInsets();

  // Основная информация
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Иконка
  const [iconEnabled, setIconEnabled] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<string>(ICONS[0]);

  // Дата
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Листание месяца: «‹» назад, «›» вперёд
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

  // Напоминания
  const [reminder, setReminder] = useState('Нет');

  // Сохранение
  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Введите название дела');
      return;
    }

    Alert.alert('Сохранение', `Дело «${name}» готово к сохранению!`, [
      { text: 'ОК', onPress: () => router.back() },
    ]);
  };

  return (
    <StarBackground>

      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 6 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ---------- Шапка ---------- */}

        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back-circle-outline" size={38} color="#fff" />
          </Pressable>

          <Text style={styles.headerTitle}>Создать</Text>

          <View style={styles.headerSpace} />
        </View>

        {/* ---------- Привычка / Дело ---------- */}

        <View style={styles.typeTabs}>
          <SelectButton
            title="Привычка"
            selected={false}
            onPress={() => router.replace('/add')}
            style={styles.typeButton}
            textStyle={styles.typeText}
          />

          <SelectButton
            title="Дело"
            selected={true}
            onPress={() => {}}
            style={styles.typeButton}
            textStyle={styles.typeText}
          />
        </View>

        {/* ---------- Название и описание ---------- */}

        <FormInput title="Название" value={name} onChangeText={setName} />

        <FormInput
          title="Описание"
          value={description}
          onChangeText={setDescription}
          multiline
        />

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
                  onPress={() => setSelectedIcon(icon)}
                  style={[styles.iconButton, selected && styles.iconSelected]}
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

        {/* ---------- Дата ---------- */}

        <FormSection style={styles.layer2}>
          <View style={[styles.sectionHeader, styles.titleOnly]}>
            <Text style={styles.rowTitle}>Дата</Text>
          </View>
        </FormSection>

        <FormSection attached>

          {/* Месяц и год */}
          <View style={styles.monthRow}>
            <Pressable onPress={() => changeMonth(-1)} hitSlop={8}>
              <Text style={styles.arrow}>‹</Text>
            </Pressable>
            <Text style={styles.monthText}>{MONTHS[month]}</Text>
            <Pressable onPress={() => changeMonth(1)} hitSlop={8}>
              <Text style={styles.arrow}>›</Text>
            </Pressable>

            <View style={styles.monthGap} />

            <Pressable onPress={() => changeYear(-1)} hitSlop={8}>
              <Text style={styles.arrow}>‹</Text>
            </Pressable>
            <Text style={styles.monthText}>{year}</Text>
            <Pressable onPress={() => changeYear(1)} hitSlop={8}>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>

          {/* Числа месяца */}
          <View style={styles.calendar}>
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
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

        {/* ---------- Напоминания ---------- */}

        <View style={styles.reminderSection}>
          <Text style={styles.reminderTitle}>Напомнить</Text>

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
          style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
        >
          <Text style={styles.saveText}>Сохранить</Text>
        </Pressable>

      </ScrollView>

    </StarBackground>
  );
}

/* ---------- Стили ---------- */

const styles = StyleSheet.create({

  container: { flex: 1 },

  content: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },

  // Порядок наложения «приклеенных» блоков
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
  backButton: { width: 44, alignItems: 'flex-start' },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  headerSpace: { width: 44 },

  // Переключение типа
  typeTabs: { flexDirection: 'row', gap: 4, marginBottom: 20 },
  typeButton: { flex: 1, height: 28, borderRadius: 8 },
  typeText: { fontSize: 14 },

  // Заголовки блоков
  sectionHeader: { minHeight: 28 },
  titleOnly: { justifyContent: 'center', paddingLeft: 18 },
  rowTitle: { color: '#fff', fontSize: 15, fontWeight: '800' },

  // Иконки
  iconList: {
    flexDirection: 'row',
    gap: 3,
    paddingLeft: 23,
    paddingTop: 9,
    paddingBottom: 3,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#999',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSelected: { backgroundColor: '#fff', borderColor: '#fff' },

  // Месяц и год
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 9,
  },
  arrow: { color: '#fff', fontSize: 24, fontWeight: '800', paddingHorizontal: 5, lineHeight: 26 },
  monthText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  monthGap: { width: 14 },

  // Календарь
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 25,
    paddingTop: 14,
    paddingBottom: 7,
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

  // Напоминания
  reminderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 18,
    paddingHorizontal: 25,
  },
  reminderTitle: { color: '#fff', fontSize: 15, fontWeight: '800' },
  reminderOptions: { flexDirection: 'row' },
  reminderButton: {
    height: 22,
    minWidth: 62,
    paddingHorizontal: 6,
    borderRadius: 11,
    marginLeft: -1,
  },
  reminderText: { fontSize: 12 },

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
  saveText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  pressed: { opacity: 0.6 },

});