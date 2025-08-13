import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Event = {
  id: string;
  title: string;
  location: string;
  date: string;
  image: string;
};

type Props = {
  event: Event;
  onPress?: () => void;
};

export default function EventCard({ event, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-white rounded-lg overflow-hidden shadow-sm mb-4"
    >
      <Image
        source={{ uri: event.image }}
        className="w-full h-48"
        resizeMode="cover"
      />
      <View className="p-3">
        <Text className="text-lg font-semibold">{event.title}</Text>
        <View className="flex-row items-center mt-1">
          <Ionicons name="location-outline" size={14} color="#6b7280" />
          <Text className="text-gray-500 text-sm ml-1">{event.location}</Text>
        </View>
        <Text className="text-gray-400 text-xs mt-1">{event.date}</Text>
      </View>
    </Pressable>
  );
}