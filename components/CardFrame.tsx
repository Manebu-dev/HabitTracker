import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type CardFrameProps = {
  done?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  corner?: ReactNode;   // значок в правом верхнем углу (колокольчик)
};

// Общая рамка карточек. done = true делает карточку блёклой
export default function CardFrame({ done = false, children, style, corner }: CardFrameProps) {
  return (
    <View style={[styles.outer, !!corner && styles.withCorner, done && styles.done]}>
      <View style={[styles.inner, style]}>{children}</View>

      {!!corner && <View style={styles.corner}>{corner}</View>}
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
  // место под значок, который выступает над рамкой
  withCorner: { marginTop: 14 },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b3b3b',
    borderRadius: 11,
  },
  corner: {
    position: 'absolute',
    top: -17,
    right: 14,
    zIndex: 2,
  },
  done: { opacity: 0.3 },
});