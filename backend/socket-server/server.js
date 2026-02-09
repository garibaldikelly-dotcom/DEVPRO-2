// ----------------------
// Servidor Node.js con Socket.io
// ----------------------
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

// Crear servidor Express
const app = express();
const server = http.createServer(app);

// Configurar Socket.io
const io = new Server(server, {
  cors: { origin: "*" } // Permitir conexiones desde cualquier origen
});

// Ruta simple para verificar que el servidor corre
app.get("/", (req, res) => {
  res.send("Servidor Socket.io corriendo ✅");
});

// ----------------------
// Eventos de Socket
// ----------------------
io.on("connection", socket => {
  const userName = socket.handshake.query.userName || "Invitado";
  console.log(`🔗 Usuario conectado: ${userName}`);

  // Recibir mensajes de chat
  socket.on("chatMessage", data => {
    console.log("Mensaje recibido:", data);

    // Enviar a todos los demás usuarios
    socket.broadcast.emit("chatMessage", data);

    // Enviar notificación a todos los demás
    socket.broadcast.emit("notification", {
      title: `Nuevo mensaje de ${data.user}`,
      message: data.message
    });
  });

  socket.on("disconnect", () => {
    console.log(`❌ Usuario desconectado: ${userName}`);
  });
});

// ----------------------
// Iniciar servidor
// ----------------------
const PORT = 3003;
server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT} ✅`);
});
