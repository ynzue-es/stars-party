// app/(tabs)/explore.tsx
import { View, FlatList } from 'react-native';
import SearchBar from '@/components/SearchBar';
import CategoryChips from '@/components/CategoryChips';
import EventCard from '@/components/EventCard';
import { events } from '../../events';

export default function ExploreScreen() {
  return (
    <View className="flex-1 bg-white pt-16">
      <SearchBar />
      <CategoryChips
        categories={[
          { key: 'music', label: 'Musique', icon: 'musical-notes' },
          { key: 'food', label: 'Repas', icon: 'restaurant' },
          { key: 'outdoor', label: 'Extérieur', icon: 'sunny' },
          { key: 'private', label: 'Privé', icon: 'lock-closed' },
        ]}
        onChangeSelected={(keys) => {
          console.log('catégories sélectionnées:', keys);
        }}
      />

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EventCard event={item} />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
      />
    </View>
  );
}