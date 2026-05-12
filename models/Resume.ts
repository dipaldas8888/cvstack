import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    title: String,

    content: Object,

    atsScore: Number,

    feedback: [String],
  },
  { timestamps: true },
);

export default mongoose.models.Resume || mongoose.model("Resume", ResumeSchema);
