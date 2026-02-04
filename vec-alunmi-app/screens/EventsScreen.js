import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const events = [
  {
    title: 'Destiny 2029',
    content: 'The annual tech fest of VEC. Don\'t miss out!',
    timestamp: new Date(),
  },
  {
    title: 'Culturals 2025',
    content: 'Showcase your talent and creativity in our cultural fest.',
    timestamp: new Date(),
  },
  {
    title: 'Project Expo',
    content: 'Final year students present their innovative projects.',
    timestamp: new Date(),
  },
];

const renderItem = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{item.title || 'VEC Update'}</Text>
    <Text style={styles.content}>{item.content}</Text>
    <Text style={styles.timestamp}>
      {item.timestamp?.toLocaleString() || ''}
    </Text>
  </View>
);

export default function EventsScreen() {
  return (
    <FlatList
      data={events}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e6f0ff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#003366',
  },
  content: {
    fontSize: 16,
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 12,
    color: 'gray',
    textAlign: 'right',
  },
});
