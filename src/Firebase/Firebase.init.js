// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHw3SCKoVn6nLxFy7iccvSGxWE2-hF-sk",
  authDomain: "eco-adventure-experience-d0f85.firebaseapp.com",
  projectId: "eco-adventure-experience-d0f85",
  storageBucket: "eco-adventure-experience-d0f85.firebasestorage.app",
  messagingSenderId: "183214589651",
  appId: "1:183214589651:web:3a41afe141241ece0ff626"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);