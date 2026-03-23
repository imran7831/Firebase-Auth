import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAKM5yQLg9Wv6YCw2nAz23aWmZsXg86Dzk", 
  authDomain: "fir-auth-7d421.firebaseapp.com",
  projectId: "fir-auth-7d421",
  storageBucket: "fir-auth-7d421.appspot.com",
  messagingSenderId: "247218527875",
  appId: "1:247218527875:web:43f4b74fcd6c6a316dc5b6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;