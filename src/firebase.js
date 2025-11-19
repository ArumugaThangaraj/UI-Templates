
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC6gnqTlTGx6II5QgEdul5i2hknf7Km0pY",
  authDomain: "loginpage-4a09a.firebaseapp.com",
  projectId: "loginpage-4a09a",
  storageBucket: "loginpage-4a09a.firebasestorage.app",
  messagingSenderId: "934462215684",
  appId: "1:934462215684:web:30d06616c8bc85e5798751",
  measurementId: "G-J4G778SJKC"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;