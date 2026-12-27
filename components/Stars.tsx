import React from 'react';
import { StyleSheet, View } from 'react-native';

const makeStars = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37 + 11) % 100}%` as const,
    top: `${(i * 53 + 7) % 100}%` as const,
    size: (i % 3) + 1,
    opacity: 0.15 + (i % 5) * 0.1,
  }));

export const SCREEN_STARS = makeStars(35);
export const CARD_STARS = makeStars(45);

export default function Stars({ stars }: { stars: ReturnType<typeof makeStars> }) {
  return (
    <View style={[StyleSheet.absoluteFill, styles.noTouch]}>
      {stars.map((s, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            borderRadius: s.size,
            backgroundColor: '#fff',
            opacity: s.opacity,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  noTouch: { pointerEvents: 'none' },
});
