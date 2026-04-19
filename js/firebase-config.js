/**
 * firebase-config.js
 *
 * Replace the placeholder values below with your actual Firebase project config.
 * Find these in: Firebase Console → Project Settings → Your Apps → SDK setup
 *
 * IMPORTANT: These values are safe to include in client-side code.
 * Restrict your API key in the Google Cloud Console to your domain for production.
 */

const firebaseConfig = {
  apiKey:            "AIzaSyDcxAe9UL1IknDCmDUe-I5z-LlnGJwLzYU",
  authDomain:        "code-camp-76b7a.firebaseapp.com",
  projectId:         "code-camp-76b7a",
  storageBucket:     "code-camp-76b7a.firebasestorage.app",
  messagingSenderId: "435080438495",
  appId:             "1:435080438495:web:46035615d31a98b887ff6a",
  measurementId:     "G-RPWT79GHDK"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Exported references used across the app
const auth = firebase.auth();
const db   = firebase.firestore();
