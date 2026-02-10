require("dotenv").config();
const mongoose = require("mongoose");
const Plan = require("../models/Plan.model");

mongoose.connect(process.env.MONGO_URI);

(async () => {
    await Plan.deleteMany();

    await Plan.insertMany([
        {
            name: "Basic",
            price: 199,
            duration: 30,
            features: ["1 Project", "Email Support"]
        },
        {
            name: "Pro",
            price: 499,
            duration: 30,
            features: ["5 Projects", "Priority Support"]
        },
        {
            name: "Premium",
            price: 999,
            duration: 90,
            features: ["Unlimited Projects", "24/7 Support"]
        }
    ]);

    console.log("Plans seeded");
    process.exit();
})();
