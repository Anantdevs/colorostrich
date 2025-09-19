import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    targetUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    actorUser: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who triggered the notification
    type: {
      type: String,
      required: true,
      enum: ["hire_request", "hire_accepted", "message", "system", "other"],
    },
    sourceId: { type: mongoose.Schema.Types.ObjectId }, // hireRequest._id, conversation._id, message._id
    payload: { type: mongoose.Schema.Types.Mixed }, // { title, preview, url, extra }
    read: { type: Boolean, default: false, index: true },
    archived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// compound index to support listing and unread queries
NotificationSchema.index({ targetUser: 1, read: 1, createdAt: -1 });

export default mongoose.models.Notification ||
  mongoose.model("Notification", NotificationSchema);
