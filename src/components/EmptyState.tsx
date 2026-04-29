import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationBox}>
        <Text style={styles.illustration}>📝</Text>
      </View>

      <Text style={styles.title}>Create Your First Note</Text>

      <Text style={styles.description}>
        No notes yet{'\n'}
        Start by creating your first shopping note.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 80,
    paddingHorizontal: 32,
  },
  description: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  illustration: {
    fontSize: 72,
  },
  illustrationBox: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 30,
    borderWidth: 1,
    height: 150,
    justifyContent: 'center',
    marginBottom: 28,
    width: 150,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
});
