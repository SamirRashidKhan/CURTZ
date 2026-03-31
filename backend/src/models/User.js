import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const subscriptionPlans = ["free", "starter", "pro", "enterprise"];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
      minlength: 6,
    },
    plan: {
      type: String,
      enum: subscriptionPlans,
      default: "free",
    },
    usage: {
      creditsUsed: {
        type: Number,
        default: 0,
        min: 0,
      },
      videosCreated: {
        type: Number,
        default: 0,
        min: 0,
      },
      monthlyGenerations: {
        type: Number,
        default: 0,
        min: 0,
      },
      lastResetAt: {
        type: Date,
        default: Date.now,
      },
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;