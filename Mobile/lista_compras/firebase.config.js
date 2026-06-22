// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC_5pAn0ythNA9HDKdDayzo7keauSza96Q",
  authDomain: "listacompras-3a-70485.firebaseapp.com",
  projectId: "listacompras-3a-70485",
  storageBucket: "listacompras-3a-70485.firebasestorage.app",
  messagingSenderId: "226067758053",
  appId: "1:226067758053:web:9f8b0f44953d6381180d0c",
  measurementId: "G-FPD9J00K18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const firestore = getFirestore(app)