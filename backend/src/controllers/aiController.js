import Project from "../models/Project.js";
import Analytics from "../models/Analytics.js";
import User from "../models/User.js";

const planLimits = {
  free: 3,
  starter: 15,
  pro: 100,
  enterprise: Infinity,
};

export async function generateVideo(req, res, next) {
  try {
    const { projectId, title, prompt } = req.body;
    const user = req.user;
    const maxVideos = planLimits[user.plan] ?? planLimits.free;

    if (user.usage.videosCreated >= maxVideos) {
      return res.status(402).json({
        success: false,
        message: "Video generation limit reached. Upgrade your plan to create more videos.",
      });
    }

    let project = null;

    if (projectId) {
      project = await Project.findOne({ _id: projectId, user: user._id });

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Project not found",
        });
      }

      if (title !== undefined) {
        project.title = title;
      }

      if (prompt !== undefined) {
        project.prompt = prompt;
      }
    } else {
      if (!title || !prompt) {
        return res.status(400).json({
          success: false,
          message: "Project title and prompt are required",
        });
      }

      project = await Project.create({
        user: user._id,
        title,
        prompt,
        status: "draft",
      });

      await Analytics.create({ project: project._id });
    }

    project.status = "processing";
    await project.save();

    const videoUrl = `https://cdn.cutz.ai/videos/${project._id}.mp4`;

    project.status = "completed";
    project.videoUrl = videoUrl;
    await project.save();

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      {
        $inc: {
          "usage.creditsUsed": 1,
          "usage.videosCreated": 1,
          "usage.monthlyGenerations": 1,
        },
      },
      { new: true, select: "-password" }
    );

    req.user = updatedUser;

    res.status(201).json({
      success: true,
      message: "Mock video generated successfully",
      data: {
        project,
        usage: updatedUser?.usage,
      },
    });
  } catch (error) {
    next(error);
  }
}