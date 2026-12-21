import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

type DayStripProps = {
  selected: Date;
  onSelect: (date: Date) => void;
};

// Неделя из 7 чисел (начиная с сегодняшнего) со стрелками и названием месяца
export default function DayStrip({ selected, onSelect }: DayStripProps) {
  const [start, setStart] = useState(() => startOfDay(new Date()));

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  // Если неделя захватывает два месяца — пишем оба: «Декабрь – Январь»
  const monthNames = days
    .map((d) => MONTHS[d.getMonth()])
    .filter((name, i, list) => list.indexOf(name) === i)
    .join(' – ');

  const shift = (step: number) => {
    setStart((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + step);
      return d;
    });
  };

  return (
    <View>
      <View style={styles.row}>
        <Pressable style={styles.arrow} onPress={() => shift(-7)} hitSlop={8}>
          <Ionicons name="chevron-back" size={18} color="#000" />
        </Pressable>

        {days.map((day) => {
          const active = sameDay(day, selected);
          return (
            <Pressable key={day.toISOString()} style={styles.dayCell} onPress={() => onSelect(day)}>
              <View style={[styles.dayCircle, active && styles.dayCircleActive]}>
                <Text style={[styles.dayText, active && styles.dayTextActive]}>
                  {day.getDate()}
                </Text>
              </View>
            </Pressable>
          );
        })}

        <Pressable style={styles.arrow} onPress={() => shift(7)} hitSlop={8}>
          <Ionicons name="chevron-forward" size={18} color="#000" />
        </Pressable>
      </View>

      <Text style={styles.month}>{monthNames}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  arrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCell: { flex: 1, alignItems: 'center' },
  dayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleActive: { backgroundColor: '#fff' },
  dayText: { color: '#fff', fontSize: 22 },
  dayTextActive: { color: '#000', fontWeight: '700' },
  month: {
    color: '#9a9a9a',
    fontSize: 15,
    fontStyle: 'italic',
    textAlign: 'right',
    paddingRight: 34,
    marginTop: 2,
  },
});