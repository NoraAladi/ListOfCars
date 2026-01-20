import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: horizontalScale(12),
    marginVertical: verticalScale(10),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: verticalScale(220),
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlayContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  errorOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(243, 244, 246, 0.95)',
  },
  errorText: {
    fontSize: normalizeFontSize(56),
    marginBottom: verticalScale(8),
  },
  errorSubtext: {
    fontSize: normalizeFontSize(12),
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  yearBadge: {
    position: 'absolute',
    top: verticalScale(12),
    right: horizontalScale(12),
    backgroundColor: COLORS.primary,
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  yearText: {
    fontSize: normalizeFontSize(12),
    fontWeight: '700',
    color: COLORS.white,
  },
  content: {
    padding: horizontalScale(14),
    justifyContent: 'space-between',
    flex: 1,
  },
  header: {
    marginBottom: verticalScale(12),
  },
  brand: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: verticalScale(2),
  },
  name: {
    fontSize: normalizeFontSize(18),
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(2),
  },
  price: {
    fontSize: normalizeFontSize(20),
    fontWeight: '800',
    color: COLORS.accent,
  },
});
