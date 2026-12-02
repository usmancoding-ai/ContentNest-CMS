import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAOoNuDYivcmFm9Rz9ap6zclNTiDF2Sfn4",
  authDomain: "contentnest-610c5.firebaseapp.com",
  projectId: "contentnest-610c5",
  storageBucket: "contentnest-610c5.firebasestorage.app",
  messagingSenderId: "220809964282",
  appId: "1:220809964282:web:f1ff5525df0f374b1a7743",
  measurementId: "G-XTZS2J9V2H"
};

const app = initializeApp(firebaseConfig);

let messaging;
if (typeof window !== "undefined") {
  messaging = getMessaging(app);
}

export { messaging, getToken };