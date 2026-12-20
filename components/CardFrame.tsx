import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type CardFrameProps = {
  done?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

// Общая рамка карточек. done = true делает карточку блёклой
export default function CardFrame({ done = false, children, style }: CardFrameProps) {
  return (
    <View style={[styles.outer, done && styles.done]}>
      <View style={[styles.inner, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 16,
    padding: 4,
    marginBottom: 8,
    backgroundColor: '#000',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b3b3b',
    borderRadius: 11,
  },
  done: { opacity: 0.3 },
});