// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBGuSLZYW1gXN5A85bvGL9Ri-xG3apBU9o",
    authDomain: "breedwise-86drv.firebaseapp.com",
    projectId: "breedwise-86drv",
    storageBucket: "breedwise-86drv.firebasestorage.app",
    messagingSenderId: "555769580303",
    appId: "1:555769580303:web:415be8331525b280998c7a",
    measurementId: "G-XXXXXXXXXX"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
