import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Stars, { SCREEN_STARS } from './Stars';

export default function Placeholder() {
  return (
    <View style={styles.screen}>
      <Stars stars={SCREEN_STARS} />
      <Text style={styles.text}>Страница в разработке</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#090909' },
  text: { color: '#888', fontSize: 15 },
});
