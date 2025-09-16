import express from "express";

// import upload from "../middlewares/uploadMiddleware";
import upload from "../middlewares/uploadMiddleware.js";
import { uploadAvatar } from "../controllers/uploadController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post(
  "/users/:id/avatar",
  authMiddleware,
  upload.single("avatar"),
  uploadAvatar
);

export default router;
