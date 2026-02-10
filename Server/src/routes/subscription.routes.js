// src/routes/subscription.routes.js
const express = require("express");
const router = express.Router();

const { subscribe, mySubscription, allSubscriptions } = require("../controllers/subscription.controller");

// Correct path to your middleware
const { authMiddleware, adminMiddleware } = require("../middlewares/auth.middleware");

// Subscribe to a plan (user)
router.post("/subscribe/:planId", authMiddleware, subscribe);

// Get current user's subscription
router.get("/my-subscription", authMiddleware, mySubscription);

// Admin: get all subscriptions
router.get("/admin/subscriptions", authMiddleware, adminMiddleware, allSubscriptions);

module.exports = router;
