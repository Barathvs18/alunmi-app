import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function ForumsScreen() {
  const posts = [
    { id: '1', topic: 'Entrepreneurship', content: 'How do you get started with a startup?' },
    { id: '2', topic: 'Tech', content: 'Let’s discuss the latest in AI innovations.' },
  ];

  return (
    <ScrollView style={styles.container}>
      {posts.map(post => (
        <View key={post.id} style={styles.card}>
          <Text style={styles.topic}>{post.topic}</Text>
          <Text style={styles.content}>{post.content}</Text>

          <TouchableOpacity
            onPress={() => alert('Comment functionality coming soon!')}
            style={styles.commentButton}
          >
            <Text style={styles.commentText}>Comment</Text>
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
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  topic: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0077b5',
    marginBottom: 6,
  },
  content: {
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
  },
  commentButton: {
    paddingVertical: 10,
    backgroundColor: '#e8f4fd',
    borderRadius: 6,
    alignItems: 'center',
  },
  commentText: {
    color: '#0077b5',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
