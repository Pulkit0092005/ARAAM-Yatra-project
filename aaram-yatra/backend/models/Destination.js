const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, default: "Uttar Pradesh" },
  category: { type: String, required: true }, // "heritage", "religious"
  description: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true, min: 500, max: 700 }, // per day
  days: { type: Number, default: 1 },
  wheelchairFriendly: { type: Boolean, default: false },
  medicalSupport: { type: Boolean, default: false },
  languages: { type: [String], default: ["Hindi", "English"] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Destination", destinationSchema);