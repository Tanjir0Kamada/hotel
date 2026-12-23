import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnbBaCHFJImiaMRc-fhvGOpCXwqxAbavI",
  authDomain: "hotel-a3f89.firebaseapp.com",
  projectId: "hotel-a3f89",
  storageBucket: "hotel-a3f89.appspot.com",
  messagingSenderId: "968029351755",
  appId: "1:968029351755:web:1b434af21e015dda2cc2ce"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);