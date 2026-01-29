// Firebase via CDN (sem npm)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// CONFIGURAÇÃO REAL DO SEU PROJETO
const firebaseConfig = {
  apiKey: "AIzaSyBhGo8v1Ya7BebBq6pr7SdeuMM_3OtzvNc",
  authDomain: "avaliacao-cdt-diadema.firebaseapp.com",
  projectId: "avaliacao-cdt-diadema",
  storageBucket: "avaliacao-cdt-diadema.firebasestorage.app",
  messagingSenderId: "221449978848",
  appId: "1:221449978848:web:c885b52f14298f433e6185"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta Auth e Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

import { auth, db } from "./firebase.js";
