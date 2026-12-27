
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileMenuItem({
  title,
  icon,
  onPress,
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.item,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={25}
        color="#fff"
      />

      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    height: 49,
    width: '100%',
    borderRadius: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#aaa',
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 13,
  },
  text: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
