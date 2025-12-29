import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase configuration from Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyDyIyMg1E7gz9pJ8-jgaIaKXj9FWsxvJBM",
    authDomain: "dasoasmi-b5231.firebaseapp.com",
    databaseURL: "https://dasoasmi-b5231-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "dasoasmi-b5231",
    storageBucket: "dasoasmi-b5231.firebasestorage.app",
    messagingSenderId: "440047659168",
    appId: "1:440047659168:web:f220f9a929376db7c4c1c5",
    measurementId: "G-MCL67W310Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
const auth = getAuth(app);

// Initialize Realtime Database
const database = getDatabase(app);

export { auth, database };
