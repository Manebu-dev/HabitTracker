import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';

import ToggleSwitch from './ToggleSwitch';

/* ---------- Строка с переключателем ---------- */

type SwitchRowProps = {
  title: string;
  value: boolean;
  onChange: (value: boolean) => void;
  style?: any;
};

export function SwitchRow({ title, value, onChange, style }: SwitchRowProps) {
  return (
    <View style={[styles.switchRow, style]}>
      <Text style={styles.rowTitle}>{title}</Text>
      <ToggleSwitch value={value} onChange={onChange} />
    </View>
  );
}

/* ---------- Поле ввода ---------- */

type FormInputProps = {
  title: string;
  value: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
};

export function FormInput({
  title,
  value,
  onChangeText,
  multiline = false,
  placeholder = '',
  keyboardType = 'default',
}: FormInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{title}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#777"
        multiline={multiline}
        keyboardType={keyboardType}
        style={[styles.input, multiline && styles.descriptionInput]}
      />
    </View>
  );
}

/* ---------- Кнопка выбора ---------- */

type SelectButtonProps = {
  title: string;
  selected: boolean;
  onPress: () => void;
  style?: any;
  textStyle?: any;
};

export function SelectButton({
  title,
  selected,
  onPress,
  style,
  textStyle,
}: SelectButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.selectButton,
        selected && styles.selectButtonActive,
        style,
      ]}
    >
      <Text
        style={[
          styles.selectText,
          selected && styles.selectTextActive,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 18,
    paddingRight: 7,
    minHeight: 28,
  },
  rowTitle: { color: '#fff', fontSize: 15, fontWeight: '800' },

  inputGroup: { marginBottom: 26 },
  inputLabel: { color: '#fff', fontSize: 16, fontWeight: '800', marginBottom: 12 },
  input: {
    height: 43,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 14,
    backgroundColor: 'rgba(30,30,30,0.65)',
    paddingHorizontal: 14,
    color: '#fff',
    fontSize: 16,
  },
  descriptionInput: {
    height: 62,
    textAlignVertical: 'top',
    paddingTop: 10,
  },

  selectButton: {
    height: 28,
    minWidth: 30,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#292929',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  selectButtonActive: { backgroundColor: '#fff', borderColor: '#fff' },
  selectText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  selectTextActive: { color: '#111' },
});