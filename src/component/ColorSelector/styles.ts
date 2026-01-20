import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  label: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(12),
  },
  colorGrid: {
    flexDirection: 'row',
    gap: horizontalScale(12),
    flexWrap: 'wrap',
  },
  colorCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColor: {
    borderColor: COLORS.secondary,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.secondary,
  },
});
