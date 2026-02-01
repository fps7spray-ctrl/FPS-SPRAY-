// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8Eyx8GiEVxMuADYSiJCG0-d0J4FIexiE",
  authDomain: "fps-spray-e7d9b.firebaseapp.com",
  projectId: "fps-spray-e7d9b",
  storageBucket: "fps-spray-e7d9b.firebasestorage.app",
  messagingSenderId: "217705837444",
  appId: "1:217705837444:web:b56d58a3c78c8d14f7a3d1"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// Enable offline persistence
firebase.firestore().enablePersistence()
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      console.log('Multiple tabs open, persistence disabled');
    } else if (err.code == 'unimplemented') {
      console.log('Offline persistence not supported');
    }
  });

console.log('Firebase initialized successfully!');
