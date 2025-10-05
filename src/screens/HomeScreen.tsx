import React, { useState } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { useSearchEventsQuery } from '../store/api/eventsApi';
import SearchBar from '../components/SearchBar';
import EventCard from '../components/EventCard';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const [page, setPage] = useState(0);
  const { data, isLoading, error } = useSearchEventsQuery({ keyword, city, page });
  const [events, setEvents] = useState<Event[]>([]);

  const handleSearch = (kw: string, ct: string) => {
    setKeyword(kw);
    setCity(ct);
    setPage(0);
    setEvents([]);
  };

  React.useEffect(() => {
    if (data?._embedded?.events) {
      setEvents((prev) => (page === 0 ? data._embedded.events : [...prev, ...data._embedded.events]));
    }
  }, [data, page]);

  const loadMore = () => {
    if (data?.page.number < data?.page.totalPages - 1) {
      setPage((prev) => prev + 1);
    }
  };

  if (error) return <Text>Error loading events</Text>;

  return (
    <View style={{ flex: 1 }}>
      <SearchBar onSearch={handleSearch} />
      {isLoading && page === 0 ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EventCard event={item} onPress={() => navigation.navigate('Details', { event: item })} />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={<Text>No events found</Text>}
          ListFooterComponent={isLoading ? <ActivityIndicator /> : null}
        />
      )}
    </View>
  );
};

export default HomeScreen;