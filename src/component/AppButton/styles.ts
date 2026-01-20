import { StyleSheet } from 'react-native';
import { COLORS, normalizeFontSize } from '../../common';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.axaBlue,
    paddingVertical: normalizeFontSize(14),
    paddingHorizontal: normalizeFontSize(24),
    borderRadius: 8,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    fontSize: normalizeFontSize(16),
  },
  disabled: {
    backgroundColor: '#a5c9ff',
  },
});
