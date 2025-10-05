import React from 'react';
import { View, FlatList, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import EventCard from '../components/EventCard';
import { useNavigation } from '@react-navigation/native';

const FavoritesScreen = () => {
  const navigation = useNavigation();
  const favorites = useSelector((state: RootState) => state.favorites.favorites);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard event={item} onPress={() => navigation.navigate('Details', { event: item })} />
        )}
        ListEmptyComponent={<Text>No favorites yet</Text>}
      />
    </View>
  );
};

export default FavoritesScreen;