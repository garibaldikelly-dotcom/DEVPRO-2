import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.get("/", async (_, res) => res.json(await User.find()));

export default router;
