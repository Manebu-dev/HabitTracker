import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function FilterTabs({ options, value, onChange }) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            style={[styles.tab, active && styles.tabActive]}
          >
            <Text style={[styles.text, active && styles.textActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  tab: {
    backgroundColor: '#3b3b3b',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 4,
  },
  tabActive: { backgroundColor: '#fff' },
  text: { color: '#fff', fontSize: 12 },
  textActive: { color: '#000' },
});