import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      trim: true,
      required: true,
    },
    prompt: {
      type: String,
      trim: true,
      required: true,
    },
    status: {
      type: String,
      enum: ["draft", "processing", "completed"],
      default: "draft",
    },
    videoUrl: {
      type: String,
      trim: true,
      default: null,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;