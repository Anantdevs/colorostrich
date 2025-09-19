import mongoose from "mongoose";

const AttachmentSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
    mimeType: String,
    size: Number,
  },
  { _id: false }
);

const MessageSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: { type: String, default: "" },
    attachments: { type: [AttachmentSchema], default: [] },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // consider lastRead per participant for scale
  },
  { timestamps: true }
);

MessageSchema.index({ conversation: 1, createdAt: -1 });

export default mongoose.models.Message ||
  mongoose.model("Message", MessageSchema);
