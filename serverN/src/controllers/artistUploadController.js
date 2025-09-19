// src/controllers/artistUploadController.js
import cloudinary from "../lib/cloudinary.js";
import User from "../models/User.js";

/**
 * POST /api/artists/:id/upload
 * Single image upload field name: "file"
 *
 * Requires `req.user` set by auth middleware (id + role).
 * Stores uploaded image metadata in the artist (User) document's gallery.
 */
export const uploadArtistImage = async (req, res) => {
  try {
    const artistId = req.params.id;
    const uploaderId = req.user?.id;

    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    // Optional: ensure that the target user is an artist
    const targetUser = await User.findById(artistId).select(
      "role gallery avatarPublicId"
    );
    if (!targetUser)
      return res.status(404).json({ message: "Artist not found" });
    if (targetUser.role !== "artist") {
      // Optionally allow admins to add images to any user
      return res.status(403).json({ message: "Target user is not an artist" });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || "kalakriti/artists";
    const publicId = `${folder}/${artistId}_${Date.now()}`;

    // upload_stream returns result in callback - wrap in Promise
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: publicId,
          resource_type: "image",
          overwrite: false,
          transformation: [
            { width: 2000, height: 2000, crop: "limit" }, // avoid huge uploads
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

    // Add to gallery
    targetUser.gallery.unshift({
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      uploadedBy: uploaderId,
      meta: {
        width: uploadResult.width,
        height: uploadResult.height,
        format: uploadResult.format,
        bytes: uploadResult.bytes,
      },
    });

    // Optionally update avatar if user has none
    // if (!targetUser.avatarPublicId) {
    //   targetUser.avatarUrl = uploadResult.secure_url;
    //   targetUser.avatarPublicId = uploadResult.public_id;
    // }

    await targetUser.save();

    return res.status(201).json({
      message: "Uploaded",
      image: {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        bytes: uploadResult.bytes,
      },
      galleryCount: targetUser.gallery.length,
    });
  } catch (err) {
    console.error("uploadArtistImage error:", err);
    return res
      .status(500)
      .json({ message: "Upload failed", error: err.message });
  }
};
