// src/app.js
const express = require("express");
const cors = require("cors"); // <-- import
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();
const app = express();

app.use(cors()); // <-- allow all origins (dev only)
app.use(express.json());

// Middleware
app.use(express.json()); // parse JSON first

// Models (register schemas)
require("./models/User.model");
require("./models/Plan.model");
require("./models/subscription.model");

// Routes
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

const planRoutes = require("./routes/plan.routes");
app.use("/api/plans", planRoutes); // GET /api/plans

const subscriptionRoutes = require("./routes/subscription.routes");
app.use("/api/subscriptions", subscriptionRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("MongoDB Connection Error:", err));

module.exports = app;
