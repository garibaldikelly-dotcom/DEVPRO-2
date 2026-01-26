import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["admin", "developer", "designer", "manager"],
    default: "developer"
  }
});

export default mongoose.models.User || mongoose.model("User", userSchema);
