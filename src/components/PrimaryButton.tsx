import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import {colors} from '../theme/colors';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'danger';
  style?: ViewStyle;
};

export default function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  style,
}: Props) {
  const backgroundColor = variant === 'danger' ? colors.danger : colors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.button, {backgroundColor}, style]}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 14,
    height: 52,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
