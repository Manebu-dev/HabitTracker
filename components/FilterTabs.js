import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Кнопки стоят друг над другом, каждую можно включать независимо.
// selected — массив включённых названий, onToggle(название) — нажатие
export default function FilterTabs({ options, selected, onToggle }) {
  return (
    <View style={styles.column}>
      {options.map((option) => {
        const active = selected.includes(option);
        return (
          <Pressable
            key={option}
            onPress={() => onToggle(option)}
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
  column: { alignItems: 'flex-end' },
  tab: {
    backgroundColor: '#3b3b3b',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 4,
  },
  tabActive: { backgroundColor: '#fff' },
  text: { color: '#fff', fontSize: 13 },
  textActive: { color: '#000' },
});