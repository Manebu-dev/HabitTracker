import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';

import CardFrame from './CardFrame';
import CheckButton from './CheckButton';
import BellBadge from './BellBadge';
import { getTimeInfo, useNow } from './timeInfo';

type HabitCardProps = {
  id: string;
  title: string;
  emoji: string;
  current: number;
  total: number;
  done?: boolean;
  onToggle?: () => void;
  time?: string | null;
  date?: string | null;
  reminder?: string;
  description?: string;
};

export default function HabitCard({
  id,
  title,
  emoji,
  current,
  total,
  done = false,
  onToggle,
  time,
  date,
  reminder,
  description,
}: HabitCardProps) {
  const progress =
    total > 0
      ? Math.min(Math.max(current / total, 0), 1)
      : 0;

  const now = useNow(!!time);
  const info = getTimeInfo(time, reminder, date, now);

  const openEdit = () => {
    router.push({
      pathname: '/add',
      params: { id },
    });
  };

  return (
    <CardFrame
      done={done}
      style={styles.body}
      corner={<BellBadge state={info.bell} />}
    >
      <Pressable
        onPress={openEdit}
        style={({ pressed }) => [
          styles.mainContent,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.icon}>
          <Text style={styles.emoji}>{emoji}</Text>
        </View>

        <View style={styles.info}>
          {/* Название и время */}
          <Text style={styles.titleLine} numberOfLines={1}>
            <Text style={styles.title}>{title}</Text>
            {info.timeText && (
              <Text style={styles.time}>
                {` (${info.timeText})`}
              </Text>
            )}
          </Text>

          {/* Информация о времени */}
          {info.relative && (
            <Text style={styles.relative}>
              {`(${info.relative})`}
            </Text>
          )}

          {/* Прогресс */}
          <View style={styles.row}>
            <Text style={styles.label}>Прогресс</Text>

            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${progress * 100}%` },
                ]}
              />
            </View>

            <Text style={styles.counter}>
              {current}/{total}
            </Text>
          </View>

          {/* Описание */}
          {!!description && (
            <View style={styles.noteBox}>
              <Text
                style={styles.description}
                numberOfLines={3}
              >
                {`"${description}"`}
              </Text>
            </View>
          )}
        </View>
      </Pressable>

      {/* Галочка отдельно от перехода к редактированию */}
      <CheckButton done={done} onPress={onToggle} />
    </CardFrame>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 14,
  },

  mainContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  pressed: {
    opacity: 0.75,
  },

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

  emoji: {
    fontSize: 28,
  },

  info: {
    flex: 1,
    marginHorizontal: 10,
  },

  titleLine: {
    flexShrink: 1,
  },

  title: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '800',
  },

  time: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },

  relative: {
    color: '#aaa',
    fontSize: 11,
    marginBottom: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  label: {
    color: '#fff',
    fontSize: 13,
    marginRight: 5,
  },

  track: {
    width: 80,
    height: 7,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#9e9e9e',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    backgroundColor: '#118a1e',
  },

  counter: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 6,
  },

  noteBox: {
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#1d1d1d',
  },

  description: {
    color: '#e0e0e0',
    fontSize: 11,
    fontStyle: 'italic',
  },
});