// src/routes/plan.routes.js
const express = require("express");
const router = express.Router();
const Plan = require("../models/Plan.model"); // make sure the file name matches exactly

// GET all plans
router.get("/", async (req, res) => {
    try {
        const plans = await Plan.find(); // use Plan, not plans
        res.json(plans);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

module.exports = router;
