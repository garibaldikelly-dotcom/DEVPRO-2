import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

app.get("/api/dashboard", async (req, res) => {
  try {
    const [tasksRes, projectsRes] = await Promise.all([
      fetch("http://tasks-service:3002/api/tasks"),
      fetch("http://projects-service:3001/api/projects"),
    ]);

    if (!tasksRes.ok || !projectsRes.ok) {
      throw new Error("Uno de los microservicios no respondió correctamente");
    }

    const tasks = await tasksRes.json();
    const projects = await projectsRes.json();

    const metrics = {
      projectsActive: projects.filter(p => p.status === "Activo").length,
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === "done").length
    };

    res.json(metrics);

  } catch (err) {
    res.status(500).json({
      error: "Dashboard service error",
      details: err.message
    });
  }
});

app.get("/", (req, res) => {
  res.send("📊 Dashboard Service OK");
});

app.listen(3004, () =>
  console.log("📊 Dashboard Service running on port 3004")
);
