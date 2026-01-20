import { Text, View } from 'react-native';
import React from 'react';
import { styles } from './styles';

const Header = ({ title = 'Discover Cars' }: { title?: string }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>Premium automotive marketplace</Text>
      </View>
    </View>
  );
};

export default Header;
