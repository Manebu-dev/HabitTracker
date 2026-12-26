
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AccountInfoCard({
  username = '',
  email = '',
  letter = 'L',
}) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{letter}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>Аккаунт</Text>

        <Text style={styles.username}>
          username: {username}
        </Text>

        <Text style={styles.email}>
          mail: {email}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 70,
    width: '100%',
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#aaa',
    backgroundColor: '#292929',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 18,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
  },
  info: {
    marginLeft: 9,
    flex: 1,
  },
  title: {
    color: '#aaa',
    fontSize: 13,
    fontWeight: '700',
  },
  username: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  email: {
    color: '#888',
    fontSize: 9,
    marginTop: 2,
  },
});
