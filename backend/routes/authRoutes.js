const express = require("express");
const { registerUser, loginUser,getProfile, } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);

router.get("/test", (req, res) => {
  res.json({
    message: "Auth Route Working",
  });
});

module.exports = router;