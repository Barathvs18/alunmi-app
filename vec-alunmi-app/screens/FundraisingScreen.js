import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function FundraisingScreen() {
  const campaigns = [
    { id: '1', title: 'Library Renovation', progress: '50% funded' },
    { id: '2', title: 'Scholarship Fund', progress: '30% funded' },
  ];

  return (
    <ScrollView style={styles.container}>
      {campaigns.map(campaign => (
        <View key={campaign.id} style={styles.card}>
          <Text style={styles.title}>{campaign.title}</Text>
          <Text style={styles.progress}>{campaign.progress}</Text>

          <TouchableOpacity
            onPress={() => alert('Donation integration coming soon!')}
            style={styles.donateButton}
          >
            <Text style={styles.donateText}>Donate</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f2ef',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0077b5',
    marginBottom: 6,
  },
  progress: {
    fontSize: 15,
    color: '#555',
    marginBottom: 12,
  },
  donateButton: {
    backgroundColor: '#0077b5',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  donateText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
