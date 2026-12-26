import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type CheckButtonProps = {
  done?: boolean;
  onPress?: () => void;
  size?: number;
};

export default function CheckButton({ done = false, onPress, size = 32 }: CheckButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      style={[styles.button, { width: size, height: size, borderRadius: size / 2 }]}
    >
      <Ionicons name="checkmark" size={size * 0.65} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});