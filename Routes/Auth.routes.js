// Routes/Auth.routes.js
const express = require("express");
const router = express.Router();
const AuthController = require("../Controllers/Auth.controllers");

router.post("/signup", AuthController.signup);
router.post("/login", AuthController.login);

module.exports = router;
