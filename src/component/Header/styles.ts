import { StyleSheet } from 'react-native';
import { COLORS, horizontalScale, normalizeFontSize, SafeAreaViewPaddingTop, verticalScale, WIDTH } from '../../common';

export const styles = StyleSheet.create({
  container: {
    width: WIDTH,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(24),
    backgroundColor: COLORS.primary,
    paddingTop:  SafeAreaViewPaddingTop,
  },
  content: {
    paddingTop: verticalScale(8),
  },
  title: {
    fontSize: normalizeFontSize(37),
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: verticalScale(8),
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: normalizeFontSize(14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
