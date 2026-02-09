// Asegurar que State exista
if (typeof State === "undefined") {
  console.error("❌ ERROR: State no está definido.");
  window.location.href = "login.html";
}

// Redirección si no hay sesión
if (!State.user) {
  window.location.href = "login.html";
}

// Mostrar nombre del usuario si el elemento existe
const userInfoEl = document.getElementById("userInfo");
if (userInfoEl) {
  userInfoEl.innerHTML = `👤 ${State.user.name}`;
}

// Conectar al socket si la función existe
if (typeof connectSocket === "function") {
  connectSocket(State.user);
} else {
  console.warn("⚠️ connectSocket() no está definido todavía.");
}

// Cargar dashboard si la función existe
if (typeof loadDashboard === "function") {
  loadDashboard();
} else {
  console.warn("⚠️ loadDashboard() no está definido todavía.");
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
// Función para cargar la vista de chat
function loadChat() {
  const view = document.getElementById("view");
  view.innerHTML = `
    <div class="chat-container">
      <header class="chat-header">
        <h2>💬 Chat del Equipo</h2>
      </header>
      <div class="chat-box" id="chatBox"></div>
      <div class="chat-input-area">
        <input type="text" id="chatInput" placeholder="Escribe un mensaje..." />
        <button id="sendBtn">Enviar</button>
      </div>
    </div>
  `;

  const chatBox = document.getElementById("chatBox");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");

  // Enviar mensaje
  const sendMessage = () => {
    const msg = chatInput.value.trim();
    if (!msg) return;

    // Mostrar local
    const messageEl = document.createElement("div");
    messageEl.textContent = `👤 ${State.user.name}: ${msg}`;
    messageEl.className = "chat-message me";
    chatBox.appendChild(messageEl);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Emitir al socket
    if (socket) socket.emit("chatMessage", { user: State.user.name, message: msg });

    chatInput.value = "";
  };

  chatInput.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });
  sendBtn.addEventListener("click", sendMessage);

  // Escuchar mensajes entrantes
  if (socket) {
  socket.on("chatMessage", data => {
    const messageEl = document.createElement("div");
    messageEl.textContent = `💬 ${data.user}: ${data.message}`;
    messageEl.className = "chat-message";
    chatBox.appendChild(messageEl);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Mostrar notificación si no es tu propio mensaje
    if (data.user !== State.user.name) {
      showNotification(`💬 Nuevo mensaje de ${data.user}`, data.message);
    }
  });
}
}

