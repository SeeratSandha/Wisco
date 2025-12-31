import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDkdjeEEC57IfhPlVDYuX0zhiXxFGXZdgE",
    authDomain: "wisco-talent.firebaseapp.com",
    projectId: "wisco-talent",
    storageBucket: "wisco-talent.firebasestorage.app",
    messagingSenderId: "243300939810",
    appId: "1:243300939810:web:e6cf5731001358c0dbf27b",
    measurementId: "G-2562VHX29H"
  };
  

// 🔴 FIRST initialize app
const app = initializeApp(firebaseConfig);

// ✅ THEN use app
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);