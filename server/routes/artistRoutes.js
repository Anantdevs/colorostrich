const express = require("express");
const router = express.Router();
const {
  uploadPortfolioImage,
  uploadForSaleImage,
  createArtistProfile,
  getAllArtists,
  getArtistById,
  updateArtistProfile,
} = require("../controllers/artistController");
const upload = require("../middlewares/upload");
const authenticate = require("../middlewares/authMiddleware");

router.post(
  "/upload-portfolio",
  authenticate,
  upload.single("image"),
  uploadPortfolioImage
);
router.post(
  "/upload-forSale",
  authenticate,
  upload.single("image"),
  uploadForSaleImage
);
// Upload single portfolio image

router.post("/", createArtistProfile);

router.get("/", getAllArtists);

router.get("/:id", getArtistById);

router.put("/:id", updateArtistProfile);

module.exports = router;
