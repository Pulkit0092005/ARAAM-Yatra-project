const express = require("express");
const Destination = require("../models/Destination");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// Add multiple destinations
router.post("/add-destinations", authMiddleware, async (req, res) => {
  try {
    console.log("📥 Adding destinations...");
    const destinations = req.body;
    
    // Clear existing (optional)
    await Destination.deleteMany({});
    console.log("🗑️ Cleared old destinations");
    
    // Add new ones
    const result = await Destination.insertMany(destinations);
    console.log(`✅ Added ${result.length} destinations`);
    
    res.json({ 
      message: `${result.length} destinations added successfully!`,
      count: result.length 
    });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;