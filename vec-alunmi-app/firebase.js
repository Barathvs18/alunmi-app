// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBAt-jsc9qTXkwVM6Z9siYS-UqT7l4Dra0",
  authDomain: "vec-alumni-app-e6737.firebaseapp.com",
  projectId: "vec-alumni-app-e6737",
  storageBucket: "vec-alumni-app-e6737.appspot.com",
  messagingSenderId: "33317621891",
  appId: "1:33317621891:web:e26424c90e9350c3620bb6",
  measurementId: "G-Z0ZD32ML9E"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
