import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
    },

    fullName: {
      type: String,
    },

    imageUrl: {
      type: String,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    credits: {
      type: Number,
      default: 10,
    },

    resumesCreated: {
      type: Number,
      default: 0,
    },

    analysesDone: {
      type: Number,
      default: 0,
    },

    coverLettersCreated: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
