import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

router.get("/", async (_, res) => res.json(await Task.find()));

router.post("/", async (req, res) => res.json(await Task.create(req.body)));

router.put("/:id", async (req, res) =>
  res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);

router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;

