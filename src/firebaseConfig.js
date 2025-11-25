// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD6B64I5ny-ogODvy17DGlnmJtf6UWh8ak",
  authDomain: "react-crud-9da39.firebaseapp.com",
  projectId: "react-crud-9da39",
  storageBucket: "react-crud-9da39.firebasestorage.app",
  messagingSenderId: "714056143998",
  appId: "1:714056143998:web:7573976867badb47fbb42f",
  measurementId: "G-K2HL5Y1VRR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app); 
// initialize anonymous auth on app load
signInAnonymously(auth).catch(err => console.error("anonymous sign-in failed:", err));