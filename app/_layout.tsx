<<<<<<< HEAD
import React, { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs, router, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { ItemsProvider } from '../store/ItemsContext';

// Основные экраны приложения
const SCREENS = [
  { name: 'index', title: 'Главная', label: 'Главное' },
  { name: 'progress', title: 'Прогресс', label: 'Прогресс' },
  { name: 'stats', title: 'Статистика', label: 'Статистика' },
  { name: 'benefit', title: 'Польза', label: 'Польза' },
  { name: 'profile', title: 'Профиль', label: 'Профиль' },
];

/* ---------- Верхняя шапка ---------- */

function Header({ title }: { title: string }) {
  const insets = useSafeAreaInsets();
  const isProfile = title === 'Профиль';

  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.headerTitle}>{title}</Text>

      <View style={styles.headerButtons}>
        <Pressable
          style={styles.headerCircle}
          onPress={() => router.navigate('/add' as Href)}
          accessibilityLabel="Добавить"
        >
          <Ionicons name="add" size={28} color="#fff" />
        </Pressable>

        <View style={styles.flame}>
          <Ionicons name="flame" size={40} color="#ffa514" />
          <Text style={styles.flameText}>7</Text>
        </View>

        {!isProfile && (
          <Pressable
            style={styles.headerCircle}
            onPress={() => router.navigate('/profile')}
            accessibilityLabel="Профиль"
          >
            <Ionicons name="person" size={24} color="#fff" />
          </Pressable>
        )}
      </View>
    </View>
  );
}

/* ---------- Иконки нижнего меню ---------- */

function TabIcon({
  tab,
  active,
}: {
  tab: string;
  active: boolean;
}) {
  switch (tab) {
    case 'index':
      return (
        <Ionicons
          name={active ? 'home' : 'home-outline'}
          size={36}
          color="#fff"
        />
      );

    case 'progress':
      return (
        <View style={styles.dashedCircle}>
          <Ionicons name="checkmark" size={26} color="#fff" />
        </View>
      );

    case 'stats':
      return (
        <Ionicons
          name={active ? 'stats-chart' : 'stats-chart-outline'}
          size={36}
          color="#fff"
        />
      );

    case 'benefit':
      return (
        <View style={styles.pluses}>
          <Ionicons
            name="add"
            size={28}
            color="#fff"
            style={styles.plusLeft}
          />
          <Ionicons
            name="add"
            size={20}
            color="#fff"
            style={styles.plusTop}
          />
          <Ionicons
            name="add"
            size={20}
            color="#fff"
            style={styles.plusBottom}
          />
        </View>
      );

    case 'profile':
      return (
        <Ionicons
          name={active ? 'person-circle' : 'person-circle-outline'}
          size={42}
          color="#fff"
        />
      );

    default:
      return null;
  }
}

/* ---------- Нижняя панель ---------- */

type BarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

function BottomBar({ state }: BarProps) {
  const insets = useSafeAreaInsets();

  // Скрываем панель на экране создания
  if (state.routes[state.index]?.name === 'add') {
    return null;
  }

  return (
    <View style={{ backgroundColor: '#090909' }}>
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        {SCREENS.map((s) => {
          const active =
            state.routes[state.index].name === s.name;

          return (
            <Pressable
              key={s.name}
              style={styles.tab}
              onPress={() =>
                router.navigate(
                  (s.name === 'index' ? '/' : `/${s.name}`) as Href
                )
              }
            >
              <View style={styles.tabIconBox}>
                <TabIcon tab={s.name} active={active} />
              </View>

              <Text
                style={[
                  styles.tabLabel,
                  active && styles.tabLabelActive,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
=======
﻿import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* headerShown: false скроет стандартную шапку */}
      <Stack.Screen name="index" />
      <Stack.Screen name="add" options={{ presentation: 'modal' }} />
      <Stack.Screen name="habit/[id]" />
    </Stack>
>>>>>>> origin/develop
  );
}

/* ---------- Общий layout ---------- */

export default function Layout() {
  return (
    <ItemsProvider>
      <StatusBar style="light" />

      <Tabs
        tabBar={(props) => <BottomBar {...props} />}
      >
        {SCREENS.map((s) => (
          <Tabs.Screen
            key={s.name}
            name={s.name}
            options={{
              title: s.title,
              header: () => <Header title={s.title} />,
            }}
          />
        ))}

        {/* Экран создания привычки */}
        <Tabs.Screen
          name="add"
          options={{
            href: null,
            headerShown: false,
          }}
        />
      </Tabs>
    </ItemsProvider>
  );
}

/* ---------- Стили ---------- */

const styles = StyleSheet.create({

  // Верхняя шапка
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingBottom: 6,
    backgroundColor: '#090909',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  headerCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flame: {
    width: 40,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  flameText: {
    position: 'absolute',
    bottom: 3,
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    textShadowColor: '#000',
    textShadowRadius: 4,
  },

  // Нижняя панель
  bottomBar: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingHorizontal: 8,
    backgroundColor: '#000',
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: '#fff',
  },

  tab: {
    flex: 1,
    alignItems: 'center',
  },

  tabIconBox: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 3,
  },

  tabLabelActive: {
    fontWeight: '800',
  },

  // Иконка прогресса
  dashedCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Иконка пользы
  pluses: {
    width: 44,
    height: 40,
  },

  plusLeft: {
    position: 'absolute',
    left: 0,
    top: 7,
  },

  plusTop: {
    position: 'absolute',
    right: 2,
    top: 1,
  },

  plusBottom: {
    position: 'absolute',
    right: 2,
    bottom: 1,
  },

});