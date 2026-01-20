import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: '45%',
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(14),
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: horizontalScale(4),
    marginVertical: verticalScale(6),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(6),
  },
  icon: {
    fontSize: 16,
    marginRight: horizontalScale(6),
  },
  label: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
});
