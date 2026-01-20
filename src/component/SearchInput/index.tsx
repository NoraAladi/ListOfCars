import { TextInput, View } from 'react-native';
import React, { useState } from 'react';
import AppIcon from '../AppIcon';
import { COLORS, ICONS } from '../../common';
import { styles } from './styles';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchInput = ({ value, onChangeText, placeholder = 'Search cars...' }: SearchInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, isFocused && styles.inputContainerFocused]}>
        <AppIcon
          name={ICONS.Ionicons.searchOutline}
          type={'Ionicons'}
          color={isFocused ? COLORS.secondary : COLORS.textSecondary}
          size={20}
        />
        <TextInput
          style={styles.inputStyle}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
    </View>
  );
};

export default SearchInput;
