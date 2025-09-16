// src/routes/courseRoutes.js
import express from "express";
import {
  getCourses,
  getCourse,
  createCourse,
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/", getCourses);
router.get("/:id", getCourse);
router.post("/", createCourse); // (admin/artist only)

export default router;
