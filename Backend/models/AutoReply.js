import mongoose from "mongoose";

const autoReplySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  category: {
    type: String,
    enum: ["sales", "job"], // abhi ke liye 2 categories
    required: true,
  },
  template: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
});

export default mongoose.model("AutoReply", autoReplySchema);
