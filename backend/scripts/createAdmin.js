import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

await mongoose.connect("mongodb://127.0.0.1:27017/devpro");

const password = await bcrypt.hash("admin123", 10);

await User.create({
  name: "Admin",
  email: "admin@devpro.com",
  password,
  role: "admin"
});

console.log("Admin creado");
process.exit();
