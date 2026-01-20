import { Text, View } from 'react-native';
import React from 'react';
import { styles } from './styles';

interface SpecItemProps {
  label: string;
  value: string | number;
  icon?: string;
}

const SpecItem = ({ label, value, icon }: SpecItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default SpecItem;
