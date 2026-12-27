import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import type { BellState } from './timeInfo';

// Колокольчик в углу карточки: залитый — напоминание уже было, контурный — ещё нет
export default function BellBadge({ state, size = 34 }: { state: BellState; size?: number }) {
  if (state === 'none') return null;

  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons
        name={state === 'filled' ? 'notifications' : 'notifications-outline'}
        size={size * 0.58}
        color="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
});