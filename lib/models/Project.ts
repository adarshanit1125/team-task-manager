import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
    name: String,
    description: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);