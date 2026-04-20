const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

// 🔥 MULTER IMPORT
const multer = require("multer");

// 🔥 STORAGE CONFIG
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// CONTROLLERS
const {
  createDisaster,
  getDisasters,
  deleteDisaster,
  updateDisaster
} = require("../controllers/disasterController");


// ================= ROUTES ================= //

// ✅ CREATE (with image upload)
router.post("/", auth, upload.single("image"), createDisaster);

// ✅ GET ALL DISASTERS
router.get("/", auth, getDisasters);

// ✅ DELETE DISASTER
router.delete("/:id", auth, deleteDisaster);

// ✅ UPDATE DISASTER (with optional image)
router.put("/:id", auth, upload.single("image"), updateDisaster);

module.exports = router;