import React from 'react';
import { StyleSheet, View } from 'react-native';

// Точки: [слева %, сверху %, размер, прозрачность]
const STARS = [
  [13, 8, 3, 0.35], [33, 12, 3, 0.28], [52, 10, 2, 0.18], [85, 9, 3, 0.35],
  [30, 31, 2, 0.2], [57, 34, 3, 0.25], [5, 38, 2, 0.18], [20, 44, 2, 0.15],
  [35, 45, 3, 0.3], [4, 60, 2, 0.18], [31, 65, 2, 0.2], [81, 59, 2, 0.18],
  [60, 73, 3, 0.28], [34, 83, 3, 0.22], [5, 95, 2, 0.2], [85, 95, 3, 0.3],
];

export default function StarBackground({ children }) {
  return (
    <View style={styles.container}>
      {STARS.map(([x, y, size, opacity], i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: '#fff',
            opacity,
          }}
        />
      ))}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#080808' },
});
