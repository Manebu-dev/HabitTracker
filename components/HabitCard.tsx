import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CardFrame from './CardFrame';
import CheckButton from './CheckButton';
import { getTimeInfo, useNow } from './timeInfo';

type HabitCardProps = {
  title: string;
  emoji: string;
  current: number;
  total: number;
  done?: boolean;
  onToggle?: () => void;
  time?: string | null;        // «16:00»
  reminder?: string;           // «Нет» / «За час» / «За 2 часа»
  description?: string;
};

export default function HabitCard({
  title,
  emoji,
  current,
  total,
  done = false,
  onToggle,
  time,
  reminder,
  description,
}: HabitCardProps) {
  const progress = total > 0 ? Math.min(Math.max(current / total, 0), 1) : 0;

  const now = useNow(!!time);
  const info = getTimeInfo(time, reminder, null, now);

  return (
    <CardFrame done={done} style={styles.body}>
      <View style={styles.icon}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>

      <View style={styles.info}>
        {/* Название, время, «через …» и колокольчик */}
        <View style={styles.titleRow}>
          <Text style={styles.titleLine} numberOfLines={2}>
            <Text style={styles.title}>{title}</Text>
            {info.timeText && <Text style={styles.time}>{` (${info.timeText})`}</Text>}
            {info.relative && <Text style={styles.relative}>{`  (${info.relative})`}</Text>}
          </Text>

          {info.bell !== 'none' && (
            <Ionicons
              name={info.bell === 'filled' ? 'notifications' : 'notifications-outline'}
              size={16}
              color="#fff"
              style={styles.bell}
            />
          )}
        </View>

        {/* Прогресс */}
        <View style={styles.row}>
          <Text style={styles.label}>Прогресс</Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.counter}>{current}/{total}</Text>
        </View>

        {/* Описание */}
        {!!description && (
          <Text style={styles.description} numberOfLines={3}>
            {`"${description}"`}
          </Text>
        )}
      </View>

      <CheckButton done={done} onPress={onToggle} />
    </CardFrame>
  );
}

const styles = StyleSheet.create({
  body: { paddingVertical: 10, paddingLeft: 10, paddingRight: 14 },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  info: { flex: 1, marginHorizontal: 10 },

  titleRow: { flexDirection: 'row', alignItems: 'center' },
  titleLine: { flexShrink: 1 },
  title: { color: '#fff', fontSize: 19, fontWeight: '800' },
  time: { color: '#fff', fontSize: 14, fontWeight: '700' },
  relative: { color: '#aaa', fontSize: 11, fontWeight: '400' },
  bell: { marginLeft: 6 },

  row: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  label: { color: '#fff', fontSize: 13, marginRight: 5 },
  track: {
    width: 80,
    height: 7,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#9e9e9e',
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: '#118a1e' },
  counter: { color: '#fff', fontSize: 10, marginLeft: 6 },

  description: {
    color: '#e0e0e0',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 6,
  },
});