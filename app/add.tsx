import { View, Text, StyleSheet } from 'react-native';

export default function AddHabitScreen() {
  return (
    <View style={styles.container}>
      <Text>Экран добавления в разработке</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});