// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB30R1KZKfYVGwI9ZOOp4bevJuvOoJEd1Q",
  authDomain: "pros-com-todo.firebaseapp.com",
  projectId: "pros-com-todo",
  storageBucket: "pros-com-todo.firebasestorage.app",
  messagingSenderId: "808952462701",
  appId: "1:808952462701:web:f3e7ea3a5419d0c9e22e64",
  measurementId: "G-00J54KYBRC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);