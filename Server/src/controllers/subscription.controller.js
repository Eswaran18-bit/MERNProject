// src/controllers/subscription.controller.js
const Subscription = require("../models/subscription.model");
const Plan = require("../models/Plan.model");
const User = require("../models/User.model");

// Subscribe a user
async function subscribe(req, res) {
    try {
        const { planId } = req.params;

        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 1);

        const subscription = await Subscription.create({
            user: req.user.id,
            plan: planId,
            start_date: startDate,
            end_date: endDate,
            status: "active"
        });

        res.status(201).json(subscription);
    } catch (error) {
        console.error("Subscribe Error:", error);
        res.status(500).json({ message: "Subscription failed", error });
    }
}

// Get current user's subscription
async function mySubscription(req, res) {
    try {
        // Expire old subscriptions automatically
        await Subscription.updateMany(
            { end_date: { $lt: new Date() }, status: "active" },
            { status: "expired" }
        );

        const subscription = await Subscription.findOne({ user: req.user.id }).populate("plan").populate("user", "name email");
        res.json(subscription);
    } catch (error) {
        console.error("MySubscription Error:", error);
        res.status(500).json({ message: "Server error", error });
    }
}

// Admin: get all subscriptions
async function allSubscriptions(req, res) {
    try {
        const subscriptions = await Subscription.find()
            .populate("user", "name email")
            .populate("plan");

        res.json(subscriptions);
    } catch (error) {
        console.error("AllSubscriptions Error:", error);
        res.status(500).json({ message: "Server error", error });
    }
}

module.exports = { subscribe, mySubscription, allSubscriptions };
