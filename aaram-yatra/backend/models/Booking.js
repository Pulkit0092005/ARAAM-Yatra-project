const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  destination: { type: String, required: true },
  days: { type: Number, required: true, min: 1, max: 7, default: 1 },
  date: { type: String, required: true },
  persons: { type: Number, required: true, min: 1, max: 10 },
  medicalNeeds: { type: String, default: "none" },
  guideLanguage: { type: String, default: "hindi" },
  foodPreference: { type: String, default: "veg" },
  pickupLocation: { type: String, required: true },
  specialAssistance: { type: Boolean, default: false },
  status: { type: String, default: "Confirmed" },
  guideName: { type: String, default: "Ramesh Kumar" },
  totalPrice: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

// ✅ Prevents "OverwriteModelError"
module.exports = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);