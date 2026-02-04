import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export default function NewsScreen() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'news'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedNews = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNews(fetchedNews);
    });

    return unsubscribe;
  }, []);

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title || 'VEC News Update'}</Text>
          <Text style={styles.content}>{item.content}</Text>
          <Text style={styles.timestamp}>{new Date(item.timestamp?.toDate?.()).toLocaleString()}</Text>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.card}>
          <Text style={styles.title}>No news yet</Text>
          <Text style={styles.content}>Stay tuned for updates from VEC Alumni Network.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 15,
    backgroundColor: '#f3f2ef',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0077b5',
    marginBottom: 8,
  },
  content: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 10,
  },
  timestamp: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'right',
  },
});
