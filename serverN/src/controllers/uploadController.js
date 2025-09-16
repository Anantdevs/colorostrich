import cloudinary from "../lib/cloudinary.js";
import User from "../models/User.js";
export const uploadAvatar = async (req, res) => {
  try {
    const userId = req.params.id;
    console.log("userId is " + userId + " req user is: " + req.user);

    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    if (req.user.id !== userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: "No file provided" });
    }

    const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || "avatars";
    const publicId = `${folder}/${userId}_${Date.now()}`;

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: publicId,
          resource_type: "image",
          overwrite: true,
          transformation: [
            { width: 1500, height: 1500, crop: "limit" },
            { quality: "auto" },
          ],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    const { secure_url: avatarUrl, public_id } = uploadResult;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.avatarPublicId) {
      cloudinary.uploader.destroy(user.avatarPublicId).catch((err) => {
        console.warn("Failed to delete previous avatar:", err.message || err);
      });
    }

    user.avatarUrl = avatarUrl;
    user.avatarPublicId = public_id;
    await user.save();

    return res.json({
      message: "Avatar uploaded",
      avatarUrl,
      publicId: public_id,
      width: uploadResult.width,
      height: uploadResult.height,
      format: uploadResult.format,
    });
  } catch (err) {
    console.error("uploadAvatar error:", err);
    return res
      .status(500)
      .json({ message: "Upload failed", error: err.message });
  }
};
