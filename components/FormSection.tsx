
import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

type FormSectionProps = {
  children: ReactNode;
  style?: ViewStyle;
};

export default function FormSection({
  children,
  style,
}: FormSectionProps) {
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
