
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CardFrame from './CardFrame';
import CheckButton from './CheckButton';

export default function HabitCard({
  title,
  emoji,
  current,
  total,
  done,
  onToggle,
}) {
  const progress = total > 0
    ? Math.min(Math.max(current / total, 0), 1)
    : 0;

  return (
    <CardFrame done={done} style={styles.body}>
      <View style={styles.icon}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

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
      </View>

      <CheckButton
        done={done}
        onPress={onToggle}
        size={32}
      />
    </CardFrame>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingVertical: 8,
    paddingLeft: 10,
    paddingRight: 14,
  },

  icon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  emoji: {
    fontSize: 26,
  },

  info: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 8,
  },

  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  label: {
    color: '#fff',
    fontSize: 13,
    marginRight: 5,
  },

  track: {
    flex: 1,
    minWidth: 20,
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
    fontSize: 9,
    marginLeft: 5,
  },
});
