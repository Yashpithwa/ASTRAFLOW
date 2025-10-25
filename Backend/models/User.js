import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    points: { type: Number, default: 100, min: 0 },
    gmailToken: { type: Object, default: null }, // stores OAuth tokens
  },
  {
    timestamps: true,
    versionKey: false, // removes __v field
  }
);

export default mongoose.model("User", userSchema);
