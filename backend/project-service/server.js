import express from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const app = express();
app.use(cors());
app.use(express.json());

/* ===============================
   DB CONFIG (LOWDB v6 FIX)
================================ */
const adapter = new JSONFile("db.json");
const db = new Low(adapter, { projects: [] });

await db.read();

/* ===============================
   ROUTES
================================ */

app.get("/api/projects", (req, res) => {
  res.json(db.data.projects);
});

app.post("/api/projects", async (req, res) => {
  const project = {
    id: Date.now(),
    ...req.body
  };

  db.data.projects.push(project);
  await db.write();

  res.status(201).json(project);
});

app.put("/api/projects/:id", async (req, res) => {
  const project = db.data.projects.find(p => p.id == req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  Object.assign(project, req.body);
  await db.write();

  res.json(project);
});

app.delete("/api/projects/:id", async (req, res) => {
  db.data.projects = db.data.projects.filter(
    p => p.id != req.params.id
  );

  await db.write();
  res.sendStatus(204);
});

/* ===============================
   SERVER
================================ */
app.listen(3001, () => {
  console.log("📁 Projects Service running on port 3001");
});
app.get("/", (req, res) => {
  res.send("📁 Projects Service OK");
});
