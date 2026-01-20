import { FlatList, SafeAreaView, Text, View } from 'react-native';
import React, { useState, useMemo } from 'react';
import Header from '../../component/Header';
import SearchInput from '../../component/SearchInput';
import CarCard from '../../component/CarCard';
import carsData from '../../data/cars.json';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  priceNumber: number;
  colors: string[];
  images: string[];
  specs: {
    engine: string;
    horsepower: string;
    fuelType: string;
    transmission: string;
    mileage: string;
    seats: number;
    trunk: string;
  };
}

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter cars based on search query
  const filteredCars = useMemo(() => {
    if (!searchQuery.trim()) {
      return carsData as Car[];
    }

    const query = searchQuery.toLowerCase();
    return (carsData as Car[]).filter(car =>
      car.name.toLowerCase().includes(query) ||
      car.brand.toLowerCase().includes(query) ||
      car.modelYear.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleCarPress = (car: Car) => {
    navigation.navigate('PDP_SCREEN', { car });
  };

  const renderCarItem = ({ item }: { item: Car }) => (
    <CarCard car={item} onPress={() => handleCarPress(item)} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>No cars found</Text>
      <Text style={styles.emptySubtitle}>Try adjusting your search criteria</Text>
    </View>
  );

  return (
    <>
      <Header title="Discover Cars" />
      <SearchInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search by name, brand, or year..."
      />

      <FlatList
        data={filteredCars}
        renderItem={renderCarItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        ListEmptyComponent={renderEmptyState}
      />
    </>
  );
};

export default HomeScreen;
