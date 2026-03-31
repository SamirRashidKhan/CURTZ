import Project from "../models/Project.js";
import Analytics from "../models/Analytics.js";

export async function createProject(req, res, next) {
  try {
    const { title, prompt, status } = req.body;

    if (!title || !prompt) {
      return res.status(400).json({
        success: false,
        message: "Title and prompt are required",
      });
    }

    const project = await Project.create({
      user: req.user._id,
      title,
      prompt,
      status: status || "draft",
    });

    await Analytics.create({ project: project._id });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjects(req, res, next) {
  try {
    const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await Project.findOne({ _id: req.params.id, user: req.user._id });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    const { title, prompt, status, videoUrl } = req.body;
    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({ success: false, message: "A valid title is required" });
      }
      updates.title = title.trim();
    }

    if (prompt !== undefined) {
      if (typeof prompt !== "string" || prompt.trim() === "") {
        return res.status(400).json({ success: false, message: "A valid prompt is required" });
      }
      updates.prompt = prompt.trim();
    }

    if (status !== undefined) {
      const validStatuses = ["draft", "processing", "completed"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status. Must be one of: " + validStatuses.join(", "),
        });
      }
      updates.status = status;
    }

    if (videoUrl !== undefined) {
      updates.videoUrl = typeof videoUrl === "string" ? videoUrl.trim() : videoUrl;
    }

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await Analytics.deleteOne({ project: project._id });

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}