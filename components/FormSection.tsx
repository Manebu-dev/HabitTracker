import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

type FormSectionProps = {
  children: ReactNode;
  style?: ViewStyle;
  // true — секция «приклеена» к предыдущей (как «Еженедельно» под «Повторением»):
  // верхний край уходит под предыдущую рамку, без зазора между ними
  attached?: boolean;
};

export default function FormSection({
  children,
  style,
  attached = false,
}: FormSectionProps) {
  return (
    <View style={[styles.container, attached && styles.attached, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 16,
    backgroundColor: 'rgba(10,10,10,0.85)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 14,
    overflow: 'hidden',
  },
  attached: {
    marginTop: -26,
    paddingTop: 18,
  },
});