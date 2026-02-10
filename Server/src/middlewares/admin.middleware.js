module.exports = (req, res, next) => {
    try {
        // auth.middleware MUST run before this
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        // Check admin role
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required",
            });
        }

        next();
    } catch (err) {
        return res.status(500).json({
            message: "Admin middleware error",
        });
    }
};
