import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {colors} from '../theme/colors';
import {Note} from '../types/note';

type Props = {
  note: Note;
  onPress: () => void;
};

export default function NoteCard({note, onPress}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}>
      <Text numberOfLines={2} style={styles.title}>
        {note.title}
      </Text>

      <Text numberOfLines={8} style={styles.content}>
        {note.content}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    maxHeight: 220,
    minHeight: 120,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 14,
    width: '100%',
  },
  content: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
  },
});
