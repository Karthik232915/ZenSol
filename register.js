
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBg_WIEwqW6o9LSjjY7lsaEGP9H7Ogv4zA",
    authDomain: "zensol-software-solutions.firebaseapp.com",
    projectId: "zensol-software-solutions",
    storageBucket: "zensol-software-solutions.firebasestorage.app",
    messagingSenderId: "350360971790",
    appId: "1:350360971790:web:720b66c93a9882dfeaea5f",
    measurementId: "G-2Y4V7XVKGY"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
