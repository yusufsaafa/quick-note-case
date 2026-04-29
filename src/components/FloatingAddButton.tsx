import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {colors} from '../theme/colors';

type Props = {
  onPress: () => void;
};

export default function FloatingAddButton({onPress}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.button}>
      <Text style={styles.plus}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    bottom: 32,
    height: 58,
    justifyContent: 'center',
    position: 'absolute',
    right: 24,
    width: 58,
  },
  plus: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '700',
    marginTop: -2,
  },
});
