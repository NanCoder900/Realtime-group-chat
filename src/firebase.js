//to be implemented later ons 
function example(){
    windows.location.reload
};

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDeNpkmR1A9hTe8JwJWZ5v6vaJ4241QBcA",
  authDomain: "smeetx.firebaseapp.com",
  projectId: "smeetx",
  storageBucket: "smeetx.appspot.com",
  messagingSenderId: "94161850208",
  appId: "1:94161850208:web:141d12b0bd9ae9fe79d805",
  measurementId: "G-Q2D3N1WR0S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);