const mongoose = require("mongoose");

const planSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        durationInMonths: { type: Number, default: 1 }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Plan", planSchema);
