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
  row: { flexDirection: 'row', justifyContent: 'center' },
  tab: {
    backgroundColor: '#3b3b3b',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
    marginHorizontal: 2,
  },
  tabActive: { backgroundColor: '#fff' },
  text: { color: '#fff', fontSize: 13 },
  textActive: { color: '#000' },
});
