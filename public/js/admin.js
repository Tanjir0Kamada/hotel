import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const loading = document.getElementById("loading");
const noAccess = document.getElementById("noAccess");
const adminPanel = document.getElementById("adminPanel");
const roomsList = document.getElementById("roomsList");
const roomForm = document.getElementById("roomForm");
const saveBtn = document.getElementById("saveBtn");

let editingId = null;

onAuthStateChanged(auth, async (user) => {
  loading.classList.add("hidden");
  if (!user) {
    window.location.href = "/";
    return;
  }
  const userSnap = await getDoc(doc(db, "users", user.uid));
  if (!userSnap.exists() || userSnap.data().role !== "admin") {
    noAccess.classList.remove("hidden");
    return;
  }
  adminPanel.classList.remove("hidden");
  loadRooms();
});

async function loadRooms() {
  roomsList.innerHTML = "";
  const snap = await getDocs(collection(db, "rooms"));
  snap.forEach((docSnap) => {
    const d = docSnap.data();
    const tr = document.createElement("tr");
    tr.className = "border-b";
    tr.innerHTML = `
      <td class="py-2">${d.roomNumber}</td>
      <td>${d.type}</td>
      <td>${d.capacity}</td>
      <td>${d.price}</td>
      <td class="text-right space-x-2">
        <button class="text-blue-600 edit-btn" data-id="${docSnap.id}">Изменить</button>
        <button class="text-red-600 delete-btn" data-id="${docSnap.id}">Удалить</button>
      </td>
    `;
    roomsList.appendChild(tr);
  });

  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.onclick = () => editRoom(btn.dataset.id);
  });
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.onclick = () => deleteRoom(btn.dataset.id);
  });
}

async function editRoom(id) {
  const snap = await getDoc(doc(db, "rooms", id));
  if (!snap.exists()) return;
  const d = snap.data();
  document.getElementById("roomNumber").value = d.roomNumber;
  document.getElementById("roomType").value = d.type;
  document.getElementById("capacity").value = d.capacity;
  document.getElementById("price").value = d.price;
  editingId = id;
  saveBtn.textContent = "Сохранить";
}

async function deleteRoom(id) {
  if (!confirm("Удалить запись?")) return;
  await deleteDoc(doc(db, "rooms", id));
  loadRooms();
}

roomForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    roomNumber: document.getElementById("roomNumber").value.trim(),
    type: document.getElementById("roomType").value.trim(),
    capacity: Number(document.getElementById("capacity").value),
    price: Number(document.getElementById("price").value)
  };

  if (editingId) {
    await updateDoc(doc(db, "rooms", editingId), data);
    editingId = null;
    saveBtn.textContent = "Добавить";
  } else {
    await addDoc(collection(db, "rooms"), data);
  }
  roomForm.reset();
  loadRooms();
});

document.getElementById("logoutBtn").onclick = async () => {
  await signOut(auth);
  window.location.href = "/";
};