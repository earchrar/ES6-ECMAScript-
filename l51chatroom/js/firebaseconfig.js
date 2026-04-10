// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBYoh_dK9G2cl2A764vhqxnr1K9eRI51CQ",
    authDomain: "es6-b2-project-92b4a.firebaseapp.com",
    projectId: "es6-b2-project-92b4a",
    storageBucket: "es6-b2-project-92b4a.firebasestorage.app",
    messagingSenderId: "914154944121",
    appId: "1:914154944121:web:e52dee2b3cf700a9afc6a8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
