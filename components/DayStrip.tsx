import React, { ElementRef, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const VISIBLE = 5;      // сколько чисел видно сразу
const DAYS_BEFORE = 30; // сколько прошедших дней можно пролистать назад
const DAYS_AFTER = 365; // и вперёд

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

// Лента дней: видно 5 чисел, листается пальцем и стрелками (по 5 чисел)
export default function DayStrip({ selected, onSelect }: DayStripProps) {
  // ElementRef<typeof ScrollView> — тип самого экземпляра, у него есть scrollTo
  const scrollRef = useRef<ElementRef<typeof ScrollView>>(null);
  const initialized = useRef(false);

  const [width, setWidth] = useState(0);
  const [first, setFirst] = useState(DAYS_BEFORE); // номер первого видимого дня

  const days = useMemo(() => {
    const today = startOfDay(new Date());
    return Array.from({ length: DAYS_BEFORE + DAYS_AFTER + 1 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i - DAYS_BEFORE);
      return d;
    });
  }, []);

  const cell = width / VISIBLE;

  // Месяц (или два) для чисел, которые видны сейчас
  const monthNames = days
    .slice(first, first + VISIBLE)
    .map((d) => MONTHS[d.getMonth()])
    .filter((name, i, list) => list.indexOf(name) === i)
    .join(' – ');

  const shift = (step: number) => {
    const target = Math.min(
      Math.max(first + step * VISIBLE, 0),
      days.length - VISIBLE
    );
    scrollRef.current?.scrollTo({ x: target * cell, animated: true });
  };

  return (
    <View>
      <View style={styles.row}>
        <Pressable style={styles.arrow} onPress={() => shift(-1)} hitSlop={8}>
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </Pressable>

        <View
          style={styles.scrollBox}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
          {width > 0 && (
            <ScrollView
              ref={scrollRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={cell}
              decelerationRate="fast"
              scrollEventThrottle={16}
              onScroll={(e) =>
                setFirst(Math.round(e.nativeEvent.contentOffset.x / cell))
              }
              // сразу встаём на сегодняшнее число
              onContentSizeChange={() => {
                if (!initialized.current) {
                  initialized.current = true;
                  scrollRef.current?.scrollTo({ x: DAYS_BEFORE * cell, animated: false });
                }
              }}
            >
              {days.map((day) => {
                const active = sameDay(day, selected);
                return (
                  <Pressable
                    key={day.toISOString()}
                    style={[styles.dayCell, { width: cell }]}
                    onPress={() => onSelect(day)}
                  >
                    {/* collapsable={false} — Android не должен «схлопывать» этот View,
                        иначе у выбранного числа пропадает скругление */}
                    <View
                      collapsable={false}
                      style={[styles.dayCircle, active && styles.dayCircleActive]}
                    >
                      <Text style={[styles.dayText, active && styles.dayTextActive]}>
                        {day.getDate()}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
        </View>

        <Pressable style={styles.arrow} onPress={() => shift(1)} hitSlop={8}>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </Pressable>
      </View>

      <Text style={styles.month}>{monthNames}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBox: { flex: 1, marginHorizontal: 6 },
  dayCell: { alignItems: 'center' },
  // Круг есть у всех чисел (прозрачный), у выбранного он белый
  dayCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleActive: { backgroundColor: '#fff', borderColor: '#fff' },
  dayText: { color: '#fff', fontSize: 23 },
  dayTextActive: { color: '#000', fontWeight: '700' },
  month: {
    color: '#9a9a9a',
    fontSize: 15,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 2,
  },
});