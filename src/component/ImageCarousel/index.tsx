import { ActivityIndicator, FlatList, Text, View, ViewStyle } from 'react-native';
import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { COLORS, HEIGHT, WIDTH } from '../../common';
import { styles } from './styles';

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadingIndex, setLoadingIndex] = useState<number | null>(0);
  const [errorIndices, setErrorIndices] = useState<Set<number>>(new Set());

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / WIDTH);
    setActiveIndex(currentIndex);
  };

  const handleImageError = (index: number) => {
    setLoadingIndex(null);
    setErrorIndices(prev => new Set(prev).add(index));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={({ item, index }) => (
          <View style={styles.imageWrapper}>
            <FastImage
              source={{ uri: item }}
              style={styles.image}
              resizeMode={FastImage.resizeMode.cover}
              fallback
              onLoadStart={() => setLoadingIndex(index)}
              onLoad={() => setLoadingIndex(null)}
              onError={() => handleImageError(index)}
            />
            {loadingIndex === index && !errorIndices.has(index) && (
              <ActivityIndicator
                size="large"
                color={COLORS.secondary}
                style={styles.loader}
              />
            )}
            {errorIndices.has(index) && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>📷</Text>
                <Text style={styles.errorSubtext}>Image unavailable</Text>
              </View>
            )}
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
      />

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {images.map((_, index) => {
          const isActive = activeIndex === index;
          const dotStyle: ViewStyle = {
            backgroundColor: isActive ? COLORS.secondary : COLORS.border,
            opacity: isActive ? 1 : 0.5,
          };
          return (
            <View
              key={index}
              style={[styles.dot, dotStyle]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default ImageCarousel;
