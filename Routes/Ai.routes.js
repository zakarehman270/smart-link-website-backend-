// Routes/Ai.routes.js
const express = require("express");
const router = express.Router();
const AiController = require("../Controllers/AiController");
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");

router.post("/generate-description", verifyToken, isAdmin, AiController.generateDescription);

module.exports = router;
