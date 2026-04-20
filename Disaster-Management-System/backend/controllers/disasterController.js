const fs = require("fs");
const path = require("path");
const Disaster = require("../models/Disaster");

// ✅ CREATE (User + Image + GeoTag)
exports.createDisaster = async (req, res) => {
  try {
    const disaster = new Disaster({
      ...req.body,
      user: req.user.id, // user linking
      image: req.file ? req.file.path : "" // multer image path
    });

    await disaster.save();
    res.status(201).json(disaster);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ GET (Only Logged-in User Data)
exports.getDisasters = async (req, res) => {
  try {
    const disasters = await Disaster.find({ user: req.user.id });
    res.json(disasters);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ DELETE (WITH IMAGE DELETE FIX 🔥)
exports.deleteDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!disaster) {
      return res.status(404).json({
        message: "Disaster not found or not authorized"
      });
    }

    // 🔥 DELETE IMAGE FILE FROM SERVER
    if (disaster.image) {
      const imagePath = path.join(__dirname, "..", disaster.image);

      fs.unlink(imagePath, (err) => {
        if (err) {
          console.log("Image delete error:", err.message);
        } else {
          console.log("Image deleted successfully");
        }
      });
    }

    await Disaster.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully (DB + Image)" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ✅ UPDATE (Only Own Data + Optional Image Replace)
exports.updateDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!disaster) {
      return res.status(404).json({
        message: "Disaster not found or not authorized"
      });
    }

    // 🔥 If new image uploaded → delete old image first
    if (req.file && disaster.image) {
      const oldImagePath = path.join(__dirname, "..", disaster.image);

      fs.unlink(oldImagePath, (err) => {
        if (err) {
          console.log("Old image delete error:", err.message);
        }
      });
    }

    disaster.title = req.body.title || disaster.title;
    disaster.description = req.body.description || disaster.description;
    disaster.location = req.body.location || disaster.location;

    if (req.file) {
      disaster.image = req.file.path;
    }

    const updated = await disaster.save();

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};