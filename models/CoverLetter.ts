import mongoose from "mongoose";

const CoverLetterSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    companyName: String,

    role: String,

    content: String,
  },
  { timestamps: true },
);

export default mongoose.models.CoverLetter ||
  mongoose.model("CoverLetter", CoverLetterSchema);
