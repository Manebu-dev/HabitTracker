import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import CardFrame from './CardFrame';
import CheckButton from './CheckButton';
import { getTimeInfo, useNow } from './timeInfo';

type TaskCardProps = {
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  done?: boolean;
  onToggle?: () => void;
  time?: string | null;        // «18:00»
  date?: string | null;        // «2026-12-24» (если дело на другой день)
  reminder?: string;           // «Нет» / «За час» / «За 2 часа»
  description?: string;
};

export default function TaskCard({
  title,
  icon,
  done = false,
  onToggle,
  time,
  date,
  reminder,
  description,
}: TaskCardProps) {
  const now = useNow(!!time);
  const info = getTimeInfo(time, reminder, date, now);

  return (
    <CardFrame done={done} style={styles.body}>
      <MaterialCommunityIcons name={icon} size={26} color="#fff" />

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.titleLine} numberOfLines={2}>
            <Text style={styles.title}>{title}</Text>
            {info.timeText && <Text style={styles.time}>{`  (${info.timeText})`}</Text>}
          </Text>

          {info.bell !== 'none' && (
            <Ionicons
              name={info.bell === 'filled' ? 'notifications' : 'notifications-outline'}
              size={14}
              color="#fff"
              style={styles.bell}
            />
          )}
        </View>

        {!!description && (
          <Text style={styles.description} numberOfLines={2}>
            {`"${description}"`}
          </Text>
        )}
      </View>

      <CheckButton done={done} onPress={onToggle} size={28} />
    </CardFrame>
  );
}

const styles = StyleSheet.create({
  body: { paddingVertical: 7, paddingLeft: 10, paddingRight: 14 },
  info: { flex: 1, marginHorizontal: 10 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  titleLine: { flexShrink: 1 },
  title: { color: '#fff', fontSize: 13, fontWeight: '600' },
  time: { color: '#fff', fontSize: 13, fontWeight: '400' },
  bell: { marginLeft: 6 },
  description: { color: '#e0e0e0', fontSize: 10, fontStyle: 'italic', marginTop: 3 },
});