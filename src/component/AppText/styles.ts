import { I18nManager, StyleSheet } from 'react-native';
import { COLORS, normalizeFontSize } from '../../common';

export const styles = StyleSheet.create({
  default: {
    fontSize: normalizeFontSize(15),
    color: COLORS.black,
    textAlign: I18nManager.isRTL ? 'left' : 'left',
  },
});
