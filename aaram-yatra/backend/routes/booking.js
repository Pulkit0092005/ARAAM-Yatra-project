const express = require("express");
const Booking = require("../models/Booking");
const Destination = require("../models/Destination");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// Helper: surcharge by city (same as frontend)
const getPickupSurcharge = (pickupLocation) => {
  const city = pickupLocation?.split(",")[0]?.trim() || "Other";
  const map = {
    "Lucknow": 0, "Agra": 100, "Varanasi": 150, "Delhi": 300,
    "Kanpur": 80, "Prayagraj": 120, "Ghaziabad": 180, "Noida": 200,
    "Mathura": 90, "Ayodhya": 110, "Jhansi": 130, "Allahabad": 120,
    "Meerut": 140, "Bareilly": 100, "Aligarh": 90, "Moradabad": 100,
    "Saharanpur": 120, "Gorakhpur": 110, "Firozabad": 80, "Other": 200
  };
  return map[city] || 200;
};

// CREATE booking (simple linear pricing)
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { destination, days, persons, pickupLocation, ...rest } = req.body;

    const dest = await Destination.findOne({ name: destination });
    if (!dest) return res.status(404).json({ message: "Destination not found" });

    const pricePerDay = dest.price || 600;
    const daysNum = days || 1;
    const personsNum = persons || 1;

    // Simple calculation: pricePerDay × days × persons
    const totalBeforeSurcharge = pricePerDay * daysNum * personsNum;

    const pickupSurcharge = getPickupSurcharge(pickupLocation);
    const totalPrice = totalBeforeSurcharge + pickupSurcharge;

    const booking = new Booking({
      ...req.body,
      userId,
      days: daysNum,
      totalPrice
    });
    await booking.save();

    res.status(201).json({
      message: "Booking created successfully",
      bookingId: booking._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET user's bookings
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CANCEL booking
router.put("/cancel/:id", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.userId !== req.user.id) return res.status(403).json({ message: "Unauthorized" });
    if (booking.status !== "Confirmed") return res.status(400).json({ message: "Cannot cancel" });
    booking.status = "Cancelled";
    await booking.save();
    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;