
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    // Personal Information
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    avatar: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
      maxlength: 300,
    },

    // Email Verification
    emailVerified: {
      type: Boolean,
      default: true,
    },

    emailVerificationToken: {
      type: String,
      default: null,
    },

    emailVerificationExpires: {
      type: Date,
      default: null,
    },

    emailVerificationLastSentAt: {
      type: Date,
      default: null,
    },

    emailVerificationResendCount: {
      type: Number,
      default: 0,
    },

    emailVerificationResendWindowStart: {
      type: Date,
      default: null,
    },

    //Password reset OTP
    resetPasswordOTP: {
      type: String,
      default: null
    },

    resetPasswordOTPExpires: {
      type: Date,
      default: null
    },

    resetPasswordVerified: {
      type: Boolean,
      default: false
    },

    // User Preferences
    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light",
      },

      weekStart: {
        type: String,
        enum: ["monday", "sunday"],
        default: "monday",
      },

      defaultView: {
        type: String,
        enum: ["all", "today", "upcoming"],
        default: "all",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
