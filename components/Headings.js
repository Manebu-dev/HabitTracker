import React from 'react';
import { StyleSheet, Text } from 'react-native';

export function SectionTitle({ children }) {
  return <Text style={styles.section}>{children}</Text>;
}

export function SubTitle({ children }) {
  return <Text style={styles.sub}>{children}</Text>;
}

const styles = StyleSheet.create({
  section: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 16, marginLeft: 6 },
  sub: { color: '#fff', fontSize: 16, fontWeight: '800', marginTop: 8, marginBottom: 6, marginLeft: 6 },
});
