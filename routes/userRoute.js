const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");


router.get("/", authController.getUserRoute);

// Signup route
router.post("/signup", authController.signup);

// signin route
router.post("/signin", authController.signin);

// logout route

router.post("/logout", authController.logout);

router.get("/profile", authController.verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Protected profile route",
    data: { userId: req.user.userId, email: req.user.email },
  });
});

module.exports = router;