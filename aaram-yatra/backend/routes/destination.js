const express = require("express");
const Destination = require("../models/Destination");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// GET all destinations (public)
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single destination
router.get("/:id", async (req, res) => {
  try {
    const dest = await Destination.findById(req.params.id);
    res.json(dest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD destination (admin only)
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const dest = new Destination(req.body);
    await dest.save();
    res.status(201).json({ message: "Destination added", dest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SEARCH destinations
router.post("/search", async (req, res) => {
  try {
    const { city, category, wheelchair } = req.body;
    let query = {};
    
    if (city) query.city = new RegExp(city, 'i');
    if (category) query.category = category;
    if (wheelchair) query.wheelchairFriendly = true;
    
    const destinations = await Destination.find(query);
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;