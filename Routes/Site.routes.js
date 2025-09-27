// Routes/Site.routes.js
const express = require("express");
const router = express.Router();
const SiteController = require("../Controllers/SiteController");
const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");

// Public routes
router.get("/", SiteController.getAllSites);
router.get("/:id", SiteController.getSiteById);

// Admin-only routes
router.post("/", verifyToken, isAdmin, upload.single("coverImage"), SiteController.createSite);
router.put("/:id", verifyToken, isAdmin, upload.single("coverImage"), SiteController.updateSite);
router.delete("/:id", verifyToken, isAdmin, SiteController.deleteSite);

module.exports = router;
