// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, Timestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAmXQPsQU5uLi2iYm-cHjpal4AR4O2RxRI",
  authDomain: "sheluvz-mario-plan.firebaseapp.com",
  projectId: "sheluvz-mario-plan",
  storageBucket: "sheluvz-mario-plan.firebasestorage.app",
  messagingSenderId: "750521917108",
  appId: "1:750521917108:web:86c267c9107499c75881e1",
  measurementId: "G-9J7NMLRWW1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth, Timestamp };