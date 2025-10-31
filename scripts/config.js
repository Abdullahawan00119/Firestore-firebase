import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyANJUOrMUB-3IFjomhWRgJ6KW-uRydStmI",
  authDomain: "authentication-fd7e6.firebaseapp.com",
  projectId: "authentication-fd7e6",
  storageBucket: "authentication-fd7e6.firebasestorage.app",
  messagingSenderId: "20434944189",
  appId: "1:20434944189:web:f10cb5ccb31f258f0437d4"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);