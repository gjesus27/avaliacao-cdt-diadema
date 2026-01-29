import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.login = async function () {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const erro = document.getElementById("erro");

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    const uid = userCredential.user.uid;

    const userDoc = await getDoc(doc(db, "users", uid));

    if (!userDoc.exists()) {
      erro.innerText = "Usuário sem permissão.";
      return;
    }

    const dados = userDoc.data();

    if (dados.role === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "avaliacao.html";
    }

  } catch (e) {
    erro.innerText = "Email ou senha inválidos.";
  }
}
