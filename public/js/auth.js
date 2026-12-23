import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let mode = "login";

const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const form = document.getElementById("authForm");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

tabLogin.onclick = () => {
  mode = "login";
  submitBtn.textContent = "Войти";
  tabLogin.className = "flex-1 py-2 bg-hotel text-white rounded-l-lg";
  tabRegister.className = "flex-1 py-2 bg-hotel-accent text-hotel-dark rounded-r-lg";
};

tabRegister.onclick = () => {
  mode = "register";
  submitBtn.textContent = "Зарегистрироваться";
  tabRegister.className = "flex-1 py-2 bg-hotel text-white rounded-r-lg";
  tabLogin.className = "flex-1 py-2 bg-hotel-accent text-hotel-dark rounded-l-lg";
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  message.textContent = "";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    if (mode === "register") {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), {
        email,
        role: "user"
      });
      message.textContent = "Регистрация успешна. Войдите.";
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "/admin";
    }
  } catch (err) {
    message.textContent = err.message;
  }
});