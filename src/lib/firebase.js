import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAwSvmGZ2mkHw9P6BxoXjVOPyRu8FnNjeU",
  authDomain: "piblov2.firebaseapp.com",
  projectId: "piblov2",
  storageBucket: "piblov2.firebasestorage.app",
  messagingSenderId: "308928944828",
  appId: "1:308928944828:web:58bdfc880e86125ed74eb9",
  measurementId: "G-0QSB229VLG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the services so our hooks can use them
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;