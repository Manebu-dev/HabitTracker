
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function FormSection({ children, style }) {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 12,
    backgroundColor: 'rgba(20,20,20,0.5)',
    marginBottom: 8,
    overflow: 'hidden',
  },
});
