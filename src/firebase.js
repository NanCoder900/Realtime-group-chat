import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyDeNpkmR1A9hTe8JwJWZ5v6vaJ4241QBcA",
  authDomain: "smeetx.firebaseapp.com",
  projectId: "smeetx",
  storageBucket: "smeetx.appspot.com",
  messagingSenderId: "94161850208",
  appId: "1:94161850208:web:141d12b0bd9ae9fe79d805",
  measurementId: "G-Q2D3N1WR0S"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

// https://firebase.google.com/docs/web/setup#available-libraries