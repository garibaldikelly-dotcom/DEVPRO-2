let socket = null;

function connectSocket(user) {
  if (!user) return console.error("Usuario no definido para socket.");

  socket = io("http://localhost:3003");

  // Conectar
  socket.on("connect", () => {
    console.log(`✅ Conectado como ${user.name} (ID: ${socket.id})`);
    socket.emit("joinRoom", { user: user.name });
  });

  // Escuchar mensajes
  socket.on("chatMessage", data => {
    if (typeof addMessageToChat === "function") {
      addMessageToChat(data.user, data.message, data.user === user.name);
    }
  });

  return socket;
}
