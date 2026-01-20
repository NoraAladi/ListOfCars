import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { COLORS } from '../../common';
import { styles } from './styles';

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  images: string[];
}

interface CarCardProps {
  car: Car;
  onPress: () => void;
}

const CarCard = ({ car, onPress }: CarCardProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
console.log('isLoading --->',{isLoading ,stillLoading: isLoading && !hasError},car.name,hasError);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [car.id, car.images]);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <FastImage
          source={{ uri: car.images[0] }}
          style={styles.image}
          resizeMode={FastImage.resizeMode.cover}
          fallback
          onLoadEnd={() => {
            setIsLoading(false);
            console.log('isLoading --onLoadEnd->',isLoading,car.name);
          }}
          onError={() => {
            console.log(`❌ Image failed for: ${car.name}`);
            setIsLoading(false);
            setHasError(true);
            console.log('isLoading --onError->',isLoading,car.name);
          }}
        />
        {isLoading && !hasError && (
          <View style={styles.overlayContainer}>
            <ActivityIndicator
              size="large"
              color={COLORS.secondary}
            />
          </View>
        )}
        {hasError && (
          <View style={styles.errorOverlay}>
            <Text style={styles.errorText}>📷</Text>
            <Text style={styles.errorSubtext}>Image unavailable</Text>
          </View>
        )}
        <View style={styles.yearBadge}>
          <Text style={styles.yearText}>{car.modelYear}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand} numberOfLines={1}>{car.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>{car.name}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>{car.price}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CarCard;
