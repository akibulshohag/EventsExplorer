import React from 'react';
import {
  View,
  Text,
  Image,
  Linking,
  StyleSheet,
  ScrollView,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Event } from '../store/api/eventsApi';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice';
import { RootState } from '../store/store';
import { Button } from 'react-native';

type DetailsRouteProp = RouteProp<{ params: { event: Event } }, 'params'>;

const DetailsScreen = () => {
  const route = useRoute<DetailsRouteProp>();
  const { event } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );
  const isFavorite = favorites.some(fav => fav.id === event.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(event.id));
    } else {
      dispatch(addFavorite(event));
    }
  };

  const imageUrl = event.images[0]?.url || '';
  const venue = event._embedded?.venues[0];
  const lat = parseFloat(venue?.location?.latitude || '0');
  const lng = parseFloat(venue?.location?.longitude || '0');
  const description = event.info || 'No description available';

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.name}>{event.name}</Text>
      <Text>Date: {event.dates.start.localDate}</Text>
      <Text>Venue: {venue?.name}</Text>
      <Text>{description}</Text>
      {lat !== 0 && lng !== 0 && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: lat,
            longitude: lng,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          <Marker coordinate={{ latitude: lat, longitude: lng }} />
        </MapView>
      )}
      <View style={{ paddingVertical: 10, marginBottom: 30 }}>
        <Button
          title="Buy Tickets"
          onPress={() => Linking.openURL(event.url)}
        />
        <View style={{ paddingVertical: 5 }}>
          <Button
            title={isFavorite ? 'Remove Favorite' : 'Add Favorite'}
            onPress={toggleFavorite}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  image: { width: '100%', height: 200 },
  name: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
  map: { width: '100%', height: 200, marginVertical: 10 },
});

export default DetailsScreen;
