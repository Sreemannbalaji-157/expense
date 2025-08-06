import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-GHa4F6MiwwaPVjtlwoD5_7NULbZdrMg",
  authDomain: "balaji-157.firebaseapp.com",
  projectId: "balaji-157",
  storageBucket: "balaji-157.firebasestorage.app",
  messagingSenderId: "275955633145",
  appId: "1:275955633145:web:b744316d01c0fd27984b28"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
