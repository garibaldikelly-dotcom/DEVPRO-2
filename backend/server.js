import express from "express";
import cors from "cors";
import eventBus from "../shared/eventBus.js";

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("🧠 Tasks Service OK");
});

// CREAR TAREA
app.post("/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    userId: req.body.userId,
    status: "todo"
  };

  tasks.push(task);

  // 🔥 PUBLICAR EVENTO
  eventBus.emit("task_created", {
    userId: task.userId,
    message: `🧠 Nueva tarea creada: ${task.title}`
  });

  res.status(201).json(task);
});

app.listen(3002, () => {
  console.log("🧠 Tasks Service running on port 3002");
});
