import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  project: String,
  status: String,
  priority: String,
  assignedTo: String,
  dueDate: String,
  hours: Number
});

export default mongoose.models.Task || mongoose.model("Task", taskSchema);
