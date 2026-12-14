
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function CardFrame({ done, children, style }) {
  return (
    <View style={[styles.outer, done && styles.done]}>
      <View style={[styles.inner, style]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
    alignSelf: 'stretch',
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 16,
    padding: 4,
    marginBottom: 8,
    backgroundColor: '#000',
  },

  inner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b3b3b',
    borderRadius: 11,
  },

  done: {
    opacity: 0.3,
  },
});
