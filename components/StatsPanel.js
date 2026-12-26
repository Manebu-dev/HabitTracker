import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ProgressRing from './ProgressRing';

// Искры: [слева %, сверху %, размер]
const SPARKS = [
  [6, 14, 8], [20, 70, 6], [34, 6, 14], [46, 40, 6], [57, 12, 10],
  [66, 78, 7], [78, 30, 9], [92, 18, 7], [90, 68, 11], [12, 46, 6],
];

// items: [{ title, label, progress, color }]
export default function StatsPanel({ items }) {
  return (
    <View style={styles.panel}>
      {SPARKS.map(([x, y, size], i) => (
        <Text key={i} style={[styles.spark, { left: `${x}%`, top: `${y}%`, fontSize: size }]}>
          ✦
        </Text>
      ))}
      {items.map((item) => (
        <View key={item.title} style={styles.item}>
          <ProgressRing progress={item.progress} label={item.label} color={item.color} />
          <View style={styles.pill}>
            <Text style={styles.pillText}>{item.title}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    flexDirection: 'row',
    backgroundColor: '#222',
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingTop: 24,
    paddingBottom: 14,
    overflow: 'hidden',
  },
  spark: { position: 'absolute', color: '#fff', opacity: 0.45 },
  item: { flex: 1, alignItems: 'center' },
  pill: {
    marginTop: 9,
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 12,
    backgroundColor: '#111',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  pillText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    fontStyle: 'italic',
    textTransform: 'uppercase',
  },
});
