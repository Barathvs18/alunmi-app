import React from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';

export default function NotificationsScreen() {
  const notifications = [
    { id: '1', message: '📅 New event added: Alumni Meetup.' },
    { id: '2', message: '💼 Your job application status has been updated.' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {notifications.map(note => (
        <View key={note.id} style={styles.card}>
          <Text style={styles.message}>{note.message}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 30, // 30px top margin
    backgroundColor: '#f3f2ef',
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: Platform.OS === 'android' ? 4 : 0,
  },
  message: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
});
