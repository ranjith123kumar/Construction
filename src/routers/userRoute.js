const express = require("express");
const userControl = require("../controllers/userControl");
const router = express.Router();

// Register new user + send mail
router.post("/register", userControl.registerUser);

// Resend details to existing user
router.post("/send-details", userControl.sentDetails);

module.exports = router;
