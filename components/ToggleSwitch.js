
import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';

export default function ToggleSwitch({ value, onChange }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={[
        styles.track,
        value && styles.active,
      ]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
    >
      <View
        style={[
          styles.thumb,
          value && styles.thumbActive,
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 43,
    height: 23,
    borderRadius: 15,
    backgroundColor: '#555',
    borderWidth: 1,
    borderColor: '#aaa',
    justifyContent: 'center',
    padding: 2,
  },
  active: {
    backgroundColor: '#fff',
  },
  thumb: {
    width: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  thumbActive: {
    alignSelf: 'flex-end',
    backgroundColor: '#000',
  },
});
