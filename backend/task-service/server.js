import express from "express";
import cors from "cors";
import EventEmitter from "events";

const eventBus = new EventEmitter();
const app = express();

app.use(cors());
app.use(express.json());

// Almacenamiento simple en memoria
let tasks = [];

app.get("/", (req, res) => {
  res.send("🧠 Tasks Service OK");
});

// Obtener todas las tareas
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Crear tarea
app.post("/api/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    status: "pending",
    userId: req.body.userId ?? null
  };

  tasks.push(task);

  // Evento PUB/SUB local
  eventBus.emit("task_created", {
    userId: task.userId,
    message: `🧠 Nueva tarea: ${task.title}`
  });

  res.status(201).json(task);
});

// Listener solo para depuración
eventBus.on("task_created", (e) => {
  console.log("📢 EventBus → task_created:", e);
});

app.listen(3002, () => {
  console.log("🧠 Tasks Service running on port 3002");
});
