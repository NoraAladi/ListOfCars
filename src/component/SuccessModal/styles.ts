import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

export const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(20),
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: horizontalScale(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  modalTitle: {
    fontSize: normalizeFontSize(20),
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(8),
  },
  modalMessage: {
    fontSize: normalizeFontSize(14),
    color: COLORS.textSecondary,
    marginBottom: verticalScale(16),
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: horizontalScale(10),
  },
  modalButton: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingVertical: verticalScale(12),
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonSecondary: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  modalButtonText: {
    fontSize: normalizeFontSize(14),
    fontWeight: '700',
    color: COLORS.white,
  },
  modalButtonTextSecondary: {
    fontSize: normalizeFontSize(14),
    fontWeight: '700',
    color: COLORS.secondary,
  },
});
