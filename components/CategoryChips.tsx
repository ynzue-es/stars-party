import React, { useState } from 'react';
import { ScrollView, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Chip = {
  key: string;
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

type Props = {
  categories: Chip[];
  defaultSelectedKeys?: string[];
  onChangeSelected?: (keys: string[]) => void;
};

export default function CategoryChips({
  categories,
  defaultSelectedKeys = [],
  onChangeSelected,
}: Props) {
  const [selected, setSelected] = useState<string[]>(defaultSelectedKeys);

  const toggle = (key: string) => {
    setSelected(prev => {
      const next = prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key];
      onChangeSelected?.(next);
      return next;
    });
  };

  return (
    <View className="mt-3">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      >
        {categories.map(({ key, label, icon }) => {
          const isActive = selected.includes(key);
          return (
            <Pressable
              key={key}
              onPress={() => toggle(key)}
              className={`flex-row items-center rounded-full px-4 py-2 border
                ${isActive ? 'bg-rose-100 border-rose-300' : 'bg-white border-gray-200'}
              `}
              android_ripple={{ color: '#eee', borderless: false }}
            >
              {icon ? <Ionicons name={icon} size={16} color={isActive ? '#ff385c' : '#6b7280'} /> : null}
              <Text className={`ml-2 text-sm ${isActive ? 'text-rose-600 font-semibold' : 'text-gray-700'}`}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}