
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ProfileMenuItem from './ProfileMenuItem';

const MENU_ITEMS = [
  {
    id: 'account',
    title: 'Аккаунт',
    icon: 'person',
  },
  {
    id: 'theme',
    title: 'Сменить тему',
    icon: 'color-palette',
  },
  {
    id: 'notifications',
    title: 'Уведомления',
    icon: 'notifications',
  },
  {
    id: 'rating',
    title: 'Оцените нас',
    icon: 'thumbs-up',
  },
];

export default function ProfileMenu({ onItemPress }) {
  return (
    <View style={styles.menu}>
      {MENU_ITEMS.map((item) => (
        <ProfileMenuItem
          key={item.id}
          title={item.title}
          icon={item.icon}
          onPress={() => onItemPress?.(item.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    gap: 8,
    width: '100%',
  },
});
