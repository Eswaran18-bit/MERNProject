const bcrypt = require("bcryptjs");
const User = require("../models/User.model"); // ✅ FIXED
const jwtUtil = require("../config/jwt");
const { registerSchema } = require("../validations/auth.validation");

// REGISTER
exports.register = async (req, res) => {
    try {
        registerSchema.parse(req.body);

        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashed = await bcrypt.hash(req.body.password, 10);

        await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashed,
        });

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const accessToken = jwtUtil.accessToken({
            id: user._id,
            role: user.role,
        });

        const refreshToken = jwtUtil.refreshToken({
            id: user._id,
        });

        res.json({ accessToken, refreshToken });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
