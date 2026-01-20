import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { COLORS, ICONS } from '../../common';
import ImageCarousel from '../../component/ImageCarousel';
import ColorSelector from '../../component/ColorSelector';
import SpecItem from '../../component/SpecItem';
import AppIcon from '../../component/AppIcon';
import SuccessModal from '../../component/SuccessModal';
import { styles } from './styles';

interface CarSpec {
  engine: string;
  horsepower: string;
  fuelType: string;
  transmission: string;
  mileage: string;
  seats: number;
  trunk: string;
}

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  priceNumber: number;
  colors: string[];
  images: string[];
  specs: CarSpec;
}

const PDPScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const car: Car = route.params?.car;
  const [selectedColor, setSelectedColor] = useState(car?.colors[0] || '#000000');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleReserve = () => {
    setShowSuccessModal(true);
  };

  if (!car) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Car details not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <AppIcon disabled name={ICONS.MaterialIcons.chevronLeft}
        color={COLORS.primary}
        type="MaterialIcons" />
        <Text style={styles.backText}>Back</Text>
        <Text style={styles.carNameCenter}>{car.name}</Text>
      </TouchableOpacity>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Image Carousel */}
        <ImageCarousel images={car.images} />

        {/* Car Header */}
        <View style={styles.carHeader}>
          <View>
            <Text style={styles.brand}>{car.brand}</Text>
            <Text style={styles.carName}>{car.name}</Text>
          </View>
          <Text style={styles.price}>{car.price}</Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Year</Text>
            <Text style={styles.statValue}>{car.modelYear}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Seats</Text>
            <Text style={styles.statValue}>{car.specs.seats}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Trunk</Text>
            <Text style={styles.statValue}>{car.specs.trunk}</Text>
          </View>
        </View>

        {/* Color Selection */}
        <ColorSelector
          colors={car.colors}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
        />

        {/* Specifications */}
        <View style={styles.specsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.specsTitle}>Technical Specifications</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Premium</Text>
            </View>
          </View>
          <View style={styles.specsGrid}>
            <SpecItem icon="⚡" label="Engine" value={car.specs.engine} />
            <SpecItem icon="🏁" label="Horsepower" value={car.specs.horsepower} />
            <SpecItem icon="⛽" label="Fuel Type" value={car.specs.fuelType} />
            <SpecItem icon="⚙️" label="Transmission" value={car.specs.transmission} />
            <SpecItem icon="📏" label="Mileage" value={car.specs.mileage} />
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>About this vehicle</Text>
          <Text style={styles.infoText}>
            This {car.modelYear} {car.brand} {car.name} is in excellent condition and ready
            for immediate delivery. All factory specifications apply. Comprehensive warranty and
            after-sales support included.
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      <SuccessModal
        visible={showSuccessModal}
        title="Reservation Successful!"
        message={`You have successfully reserved this amazing ${car.name}.`}
        primaryLabel="Done"
        onPrimary={() => {
          setShowSuccessModal(false);
          navigation.navigate('HOME_SCREEN');
        }}
        secondaryLabel="Continue Shopping"
        onSecondary={() => {
          setShowSuccessModal(false);
          navigation.navigate('HOME_SCREEN');
        }}
        onRequestClose={() => setShowSuccessModal(false)}
      />

      {/* Reserve Button */}
      <TouchableOpacity
        style={styles.reserveButton}
        onPress={handleReserve}
        activeOpacity={0.8}
      >
        <Text style={styles.reserveText}>Pay / Reserve Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PDPScreen;
