import { StyleSheet } from 'react-native';
import { COLORS, HEIGHT, WIDTH, normalizeFontSize } from '../../common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: WIDTH,
    height: HEIGHT * 0.35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loader: {
    position: 'absolute',
    zIndex: 10,
  },
  errorContainer: {
    position: 'absolute',
    zIndex: 10,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 64,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: normalizeFontSize(14),
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
