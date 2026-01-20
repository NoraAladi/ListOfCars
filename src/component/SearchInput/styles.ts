import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale, WIDTH } from '../../common';

export const styles = StyleSheet.create({
  container: {
    width: WIDTH,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: COLORS.white,
  },
  inputContainer: {
    width: '100%',
    height: verticalScale(52),
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: horizontalScale(16),
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
  },
  inputContainerFocused: {
    borderColor: COLORS.secondary,
    shadowOpacity: 0.15,
  },
  inputStyle: {
    flex: 1,
    height: '100%',
    fontSize: normalizeFontSize(15),
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
});
