const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed ✅",
    userId: req.userId
  });
});

module.exports = router;
