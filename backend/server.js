import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";
import taskRoutes from "./routes/tasks.js";
import userRoutes from "./routes/users.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/devpro")
  .then(() => console.log("✅ MongoDB conectado"))
  .catch(err => console.error(err));

app.listen(5000, () =>
  console.log("🚀 Backend en http://localhost:5000")
);
