const express = require("express");
const userControl = require("../controllers/userControl");
const router = express.Router();

router.post("/register", userControl.registerUser);

router.post("/send-details", userControl.sentDetails);

module.exports = router;
