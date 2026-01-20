import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { AppText } from '../AppText';
import { COLORS } from '../../common';
import { styles } from './styles';

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export default function AppButton({
  label,
  onPress,
  loading = false,
  disabled = false,
  style,
  textStyle,
}: Props) {
  const isDisabled = loading || disabled;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={[styles.button, isDisabled && styles.disabled, style]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <AppText style={[styles.text, textStyle]}>{label}</AppText>
      )}
    </TouchableOpacity>
  );
}

