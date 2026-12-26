
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileHeader({ level = 7, onAdd }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Профиль</Text>

      <View style={styles.actions}>
        <Pressable style={styles.addButton} onPress={onAdd}>
          <Ionicons name="add" size={27} color="#fff" />
        </Pressable>

        <View style={styles.level}>
          <Text style={styles.flame}>🔥</Text>
          <Text style={styles.levelText}>{level}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 9,
    marginBottom: 19,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  addButton: {
    width: 29,
    height: 29,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  level: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  flame: {
    fontSize: 23,
  },
  levelText: {
    position: 'absolute',
    top: 8,
    color: '#fff',
    fontSize: 10,
    fontWeight: '900',
  },
});
