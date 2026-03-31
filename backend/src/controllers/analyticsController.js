import Analytics from "../models/Analytics.js";
import Project from "../models/Project.js";

export async function getAnalytics(req, res, next) {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const analytics = await Analytics.findOne({ project: project._id });

    res.json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateAnalytics(req, res, next) {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      user: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const { views, engagementRate, avgWatchTime, lastViewedAt } = req.body;
    const updates = {};

    if (views !== undefined) {
      updates.views = views;
    }

    if (engagementRate !== undefined) {
      updates.engagementRate = engagementRate;
    }

    if (avgWatchTime !== undefined) {
      updates.avgWatchTime = avgWatchTime;
    }

    if (lastViewedAt !== undefined) {
      updates.lastViewedAt = lastViewedAt;
    }

    const analytics = await Analytics.findOneAndUpdate(
      { project: project._id },
      { $set: updates },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Analytics updated successfully",
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
}