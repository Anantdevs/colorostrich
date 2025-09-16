// src/routes/cartRoutes.js
import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  applyPromo,
  checkout,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/", getCart);
router.post("/add", addToCart);
router.patch("/:itemId", updateCartItem);
router.delete("/:itemId", removeCartItem);
router.post("/apply-promo", applyPromo);
router.post("/checkout", checkout);

export default router;
