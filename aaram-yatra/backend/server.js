const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const protectedRoutes = require("./routes/protected");
const destinationRoutes = require("./routes/destination");
const adminRoutes = require("./routes/admin");
const bookingRoutes = require("./routes/booking");  // 👈 ADD THIS

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bookings", bookingRoutes);  // 👈 ADD THIS

// test route
app.get("/", (req, res) => {
  res.send("Backend running");
});

// database
mongoose
  .connect("mongodb://127.0.0.1:27017/aaramYatra")
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log(err));

// server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});