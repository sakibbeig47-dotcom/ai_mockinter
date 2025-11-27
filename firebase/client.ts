
import { getFirestore } from "firebase/firestore";
import { initializeApp, getApp,getApps } from "firebase/app";

import { getAuth } from "firebase/auth";
import { Firestore } from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwIZpYgk8M3kmDZXsIRrzzZwS73zKVOgs",
  authDomain: "preptech47.firebaseapp.com",
  projectId: "preptech47",
  storageBucket: "preptech47.firebasestorage.app",
  messagingSenderId: "14722369383",
  appId: "1:14722369383:web:4474d695013a080290d1c2",
  measurementId: "G-293R00X11E"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) :getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);