const mongoose = require("mongoose");
const Destination = require("./models/Destination");

mongoose.connect("mongodb://127.0.0.1:27017/aaramYatra").then(async () => {
  const destinations = await Destination.find();
  for (let d of destinations) {
    const newPrice = Math.floor(Math.random() * 201) + 500; // 500 to 700
    d.price = newPrice;
    await d.save();
    console.log(`${d.name} → ₹${newPrice}/day`);
  }
  console.log("✅ All prices updated!");
  process.exit();
});