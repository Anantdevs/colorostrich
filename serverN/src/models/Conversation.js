import mongoose from "mongoose";

const ConversationSchema = new mongoose.Schema(
  {
    participants: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    hireRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HireRequest",
      index: true,
    },
    lastMessageAt: { type: Date, default: Date.now, index: true },
    meta: { type: mongoose.Schema.Types.Mixed }, // status, agreedPrice, etc
  },
  { timestamps: true }
);

ConversationSchema.index({ participants: 1, lastMessageAt: -1 });

export default mongoose.models.Conversation ||
  mongoose.model("Conversation", ConversationSchema);
