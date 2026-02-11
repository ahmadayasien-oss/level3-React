import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDiPmJhTft0wdP2uIvftubSPXNtwAvn8o4",
  authDomain: "react-level2-a0a4c.firebaseapp.com",
  projectId: "react-level2-a0a4c",
  storageBucket: "react-level2-a0a4c.firebasestorage.app",
  messagingSenderId: "23264691462",
  appId: "1:23264691462:web:b22d04ea8979dc9007ca87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);