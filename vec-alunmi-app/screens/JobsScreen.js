import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const jobs = [
  {
    title: 'Software Engineer',
    content: 'Looking for a React Native developer with 2+ years experience.',
    timestamp: new Date(),
  },
  {
    title: 'Backend Developer',
    content: 'Node.js developer required for fintech startup.',
    timestamp: new Date(),
  },
  {
    title: 'UI/UX Designer',
    content: 'Creative designer with experience in mobile app UI needed.',
    timestamp: new Date(),
  },
  {
    title: 'Project Manager',
    content: 'Tech-savvy PM needed to handle cross-functional teams.',
    timestamp: new Date(),
  },
];

export default function JobCardsScreen() {
  return (
    <ScrollView style={styles.container}>
      {jobs.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>{item.title || 'VEC Update'}</Text>
          <Text style={styles.content}>{item.content}</Text>
          <Text style={styles.timestamp}>
            {item.timestamp?.toLocaleString() || ''}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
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
