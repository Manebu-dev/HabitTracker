import { View, Text, StyleSheet } from 'react-native';

export default function HabitDetailScreen() {
  return (
    <View style={styles.container}>
      <Text>Экран статистики в разработке</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
