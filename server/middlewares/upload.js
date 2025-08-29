// server/middlewares/upload.js
const multer = require("multer");

// Use memory storage (no local temp file)
const storage = multer.memoryStorage();

const upload = multer({ storage });

module.exports = upload;
