import User from "../models/User.js";

const planLimits = {
  free: 3,
  starter: 15,
  pro: 100,
  enterprise: 1000,
};

export async function getProfile(req, res, next) {
  try {
    res.json({ success: true, data: req.user });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const { plan } = req.body;
    const updates = {};

    if (plan) {
      updates.plan = plan;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
      select: "-password",
    });

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
}

export function getPlanLimit(plan = "free") {
  return planLimits[plan] ?? planLimits.free;
}
