import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import EventEmitter from "events";

const eventBus = new EventEmitter(); // 🔥 EventBus interno

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// Ping rápido para pruebas
app.get("/", (req, res) => {
  res.send("🔔 Notifications Service OK");
});

// Manejo de conexiones
io.on("connection", socket => {
  console.log("⚡ Usuario conectado");

  socket.on("join", userId => {
    console.log(`📌 Usuario ${userId} se unió a su room.`);
    socket.join(userId);
  });

  socket.on("disconnect", () => {
    console.log("❌ Usuario desconectado");
  });
});

// SUBSCRIBE a eventos
eventBus.on("task_created", data => {
  console.log("📢 Notificando a usuario:", data);
  io.to(data.userId).emit("notification", data.message);
});

// Exportamos el eventBus para otros microservicios si es necesario
export { eventBus };

server.listen(3003, () => {
  console.log("🔔 Notifications Service running on port 3003");
});
