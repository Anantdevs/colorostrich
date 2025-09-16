// src/routes/productRoutes.js
import express from "express";
import {
  getProducts,
  getProduct,
  createProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", createProduct); // admin only

export default router;
