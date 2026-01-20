import { StyleSheet } from 'react-native';
import { COLORS, normalizeFontSize, verticalScale, horizontalScale } from '../../common';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingVertical: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(16),
    minHeight: 400,
  },
  emptyIcon: {
    fontSize: normalizeFontSize(64),
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: normalizeFontSize(18),
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(8),
  },
  emptySubtitle: {
    fontSize: normalizeFontSize(14),
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
