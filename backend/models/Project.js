import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: String,
  priority: String,
  startDate: String,
  endDate: String,
  progress: Number,
  members: [String]
});

export default mongoose.models.Project || mongoose.model("Project", projectSchema);
