import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ msg: "Usuario no encontrado" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ msg: "Contraseña incorrecta" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "SECRET",
    { expiresIn: "1d" }
  );

  res.json({
    token,
    user: { id: user._id, name: user.name, role: user.role }
  });
});

export default router;
