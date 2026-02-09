// chat.js

const currentUser = State?.user || { id: 1, name: "Demo" };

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

  if (!window.socket && typeof connectSocket === "function") {
    connectSocket(currentUser);
  }
  if (!window.socket) return console.error("Socket no disponible");

  const addMessage = (userName, message, me = false) => {
    const div = document.createElement("div");
    div.className = `chat-message ${me ? "me" : ""}`;
    div.innerHTML = `<strong>${userName}:</strong> ${message}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  };

  const sendMessage = () => {
    const msg = chatInput.value.trim();
    if (!msg) return;

    addMessage(currentUser.name, msg, true);
    socket.emit("chatMessage", { user: currentUser.name, message: msg });
    chatInput.value = "";
  };

  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
  });

  // Mensajes entrantes
  socket.on("chatMessage", data => {
    if (data.user !== currentUser.name) {
      addMessage(data.user, data.message);

      // Notificación segura
      ensureNotificationPermission(() => {
        showNotification(`💬 Nuevo mensaje de ${data.user}`, data.message);
      });
    }
  });
}
