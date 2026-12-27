import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// progress: число от 0 до 1, label: текст в центре
export default function ProgressRing({ progress, label, color, size = 58, stroke = 8 }) {
  const degrees = Math.min(Math.max(progress, 0), 1) * 360;
  const half = size / 2;
  const box = { width: size, height: size };
  const ring = { ...box, borderRadius: half, borderWidth: stroke };

  // Половина кольца: цветная полуокружность поворачивается внутри обрезающего окна
  const renderHalf = (side, angle) => {
    const isRight = side === 'right';
    return (
      <View style={[styles.clip, { left: isRight ? half : 0, width: half, height: size }]}>
        <View style={[box, { marginLeft: isRight ? -half : 0, transform: [{ rotate: `${angle}deg` }] }]}>
          <View style={[styles.clip, { left: isRight ? 0 : half, width: half, height: size }]}>
            <View style={[ring, { marginLeft: isRight ? 0 : -half, borderColor: color }]} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={box}>
      <View style={[ring, styles.track]} />
      {renderHalf('right', Math.min(degrees, 180))}
      {degrees > 180 && renderHalf('left', degrees - 180)}
      <View style={styles.center}>
        <Text style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { borderColor: '#fff', backgroundColor: '#262626' },
  clip: { position: 'absolute', top: 0, overflow: 'hidden' },
  center: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#fff', fontSize: 15, fontWeight: '800' },
});