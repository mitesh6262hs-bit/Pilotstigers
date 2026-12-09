import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA16QfMkIF__g9JVtfanLSqiOPiBomsb2U",
  authDomain: "tigerslots1.firebaseapp.com",
  databaseURL: "https://tigerslots1-default-rtdb.firebaseio.com",
  projectId: "tigerslots1",
  storageBucket: "tigerslots1.firebasestorage.app",
  messagingSenderId: "80433400895",
  appId: "1:80433400895:web:ffe656724a5159b3887c8a"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
