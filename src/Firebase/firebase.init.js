// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBVSw6rpPMgJbRyTqayFnoftrfPVlyx26Q",
  authDomain: "skill-nova-app.firebaseapp.com",
  projectId: "skill-nova-app",
  storageBucket: "skill-nova-app.firebasestorage.app",
  messagingSenderId: "936242865963",
  appId: "1:936242865963:web:10a45336d5d80a68d3476e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);