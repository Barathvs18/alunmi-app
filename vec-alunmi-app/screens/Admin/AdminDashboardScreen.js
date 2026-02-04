import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, ScrollView, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { db, storage } from '../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';

export default function AdminDashboardScreen() {
  const [news, setNews] = useState('');
  const [event, setEvent] = useState('');
  const [network, setNetwork] = useState('');
  const [job, setJob] = useState('');
  const [image, setImage] = useState(null);

  const uploadData = async (type, data, clearState) => {
    if (!data.trim()) {
      alert(`${type} cannot be empty`);
      return;
    }
    try {
      await addDoc(collection(db, type), {
        content: data,
        timestamp: serverTimestamp(),
      });
      alert(`${type} uploaded successfully`);
      clearState('');
    } catch (error) {
      console.error(`Upload ${type} error:`, error);
      alert(`Error uploading ${type}: ${error.message}`);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Image picker error:", error);
      alert("Failed to pick image");
    }
  };

  const uploadImage = async () => {
    if (!image) return alert("No image selected");

    try {
      const response = await fetch(image);
      const blob = await response.blob();
      const imageId = uuidv4();
      const imageRef = ref(storage, `mediaGallery/${imageId}`);

      await uploadBytes(imageRef, blob);
      const downloadURL = await getDownloadURL(imageRef);

      await addDoc(collection(db, "mediaGallery"), {
        imageUrl: downloadURL,
        timestamp: serverTimestamp()
      });

      alert("Image uploaded successfully!");
      setImage(null);
    } catch (error) {
      console.error("Image upload error:", error);
      alert("Error uploading image: " + error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Admin Dashboard</Text>

      {/* News */}
      <TextInput
        style={styles.input}
        placeholder="Add News"
        value={news}
        onChangeText={setNews}
      />
      <Button title="Upload News" onPress={() => uploadData('news', news, setNews)} />

      {/* Event */}
      <TextInput
        style={styles.input}
        placeholder="Add Event"
        value={event}
        onChangeText={setEvent}
      />
      <Button title="Upload Event" onPress={() => uploadData('events', event, setEvent)} />

      {/* Networking */}
      <TextInput
        style={styles.input}
        placeholder="Add Networking Update"
        value={network}
        onChangeText={setNetwork}
      />
      <Button title="Upload Networking" onPress={() => uploadData('networking', network, setNetwork)} />

      {/* Jobs */}
      <TextInput
        style={styles.input}
        placeholder="Add Job"
        value={job}
        onChangeText={setJob}
      />
      <Button title="Upload Job" onPress={() => uploadData('jobs', job, setJob)} />

      {/* Media */}
      <View style={{ marginTop: 20 }}>
        <Text style={styles.header}>Upload Media</Text>
        {image && <Image source={{ uri: image }} style={styles.image} />}
        <Button title="Pick an Image" onPress={pickImage} />
        <View style={{ marginTop: 10 }}>
          <Button title="Upload Image" onPress={uploadImage} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 20, textAlign: 'center', marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: 200,
    marginTop: 10,
    borderRadius: 10
  }
});
