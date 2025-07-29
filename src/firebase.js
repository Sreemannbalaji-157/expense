import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwA9DP8X1BWa4ULAlUsSO8Ri8EsAvrJlE",
  authDomain: "spendwise-d9b90.firebaseapp.com",
  projectId: "spendwise-d9b90",
  storageBucket: "spendwise-d9b90.firebasestorage.app",
  messagingSenderId: "581581030300",
  appId: "1:581581030300:web:ca147bac6569d1306f3e59"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
