import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAegLbX3bpG3LAvB2t2B78Y6dClg3_-ngY",
  authDomain: "personal-health-record-b21a5.firebaseapp.com",
  projectId: "personal-health-record-b21a5",
  storageBucket: "personal-health-record-b21a5.firebasestorage.app",
  messagingSenderId: "1028364843509",
  appId: "1:1028364843509:web:7afcd05669b45cc52a48bc",
  measurementId: "G-MXDMPFTTQL",
};


const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app); 
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
