
import React from 'react';

import {
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

// Готовые компоненты
import StarBackground from '../components/StarBackground';
import AccountInfoCard from '../components/AccountInfoCard';
import ProfileMenu from '../components/ProfileMenu';

export default function ProfileScreen() {

  const handleMenuPress = (id: string) => {
    switch (id) {
      case 'account':
        Alert.alert('Аккаунт', 'Настройки аккаунта');
        break;

      case 'theme':
        Alert.alert('Тема', 'Настройки оформления');
        break;

      case 'notifications':
        Alert.alert('Уведомления', 'Настройки уведомлений');
        break;

      case 'rating':
        Alert.alert('Оцените нас', 'Спасибо за поддержку!');
        break;
    }
  };

  return (
    <StarBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* Информация об аккаунте */}

        <AccountInfoCard
          username=""
          email=""
          letter=""
        />

        {/* Меню профиля */}

        <ProfileMenu
          onItemPress={handleMenuPress}
        />

      </ScrollView>
    </StarBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 10,
    paddingTop: 12,
    paddingBottom: 30,
  },
});
