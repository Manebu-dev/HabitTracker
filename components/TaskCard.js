import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import CardFrame from './CardFrame';
import CheckButton from './CheckButton';

// icon: имя значка из MaterialCommunityIcons
export default function TaskCard({ title, icon, done, onToggle }) {
  return (
    <CardFrame done={done} style={styles.body}>
      <MaterialCommunityIcons name={icon} size={24} color="#fff" />
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <CheckButton done={done} onPress={onToggle} size={26} />
    </CardFrame>
  );
}

const styles = StyleSheet.create({
  body: { paddingVertical: 5, paddingLeft: 10, paddingRight: 14 },
  title: { flex: 1, color: '#fff', fontSize: 12, marginHorizontal: 8 },
});
