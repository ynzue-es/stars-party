import { View, TextInput } from 'react-native';
import React from 'react';

export default function SearchBar() {
  return (
    <View className="flex-row items-center bg-gray-100 rounded-[10px] px-4 py-4 mx-4 mt-4">
      <TextInput
        placeholder="Rechercher une soirée..."
        placeholderTextColor="#999"
        className="flex-1 text-base text-gray-800"
      />
    </View>
  );
}