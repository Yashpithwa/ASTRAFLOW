import mongoose from "mongoose";

const emailLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    emailsSent: { type: Number, default: 0 },
    failedEmails: { type: Number, default: 0 },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
    versionKey: false, // removes __v field (optional, cleaner)
  }
);

export default mongoose.model("EmailLog", emailLogSchema);
