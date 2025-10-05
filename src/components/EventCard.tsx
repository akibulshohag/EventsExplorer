import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Event } from '../store/api/eventsApi';

interface EventCardProps {
  event: Event;
  onPress: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onPress }) => {
  const imageUrl = event.images[0]?.url || '';
  const venue = event._embedded?.venues[0]?.name || 'Unknown';
  const category = event.classifications[0]?.segment.name || 'Unknown';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{event.name}</Text>
        <Text>{event.dates.start.localDate}</Text>
        <Text>Venue: {venue}</Text>
        <Text>Category: {category}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', margin: 10, borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  image: { width: 100, height: 100 },
  info: { padding: 10, flex: 1 },
  name: { fontWeight: 'bold' },
});

export default EventCard;