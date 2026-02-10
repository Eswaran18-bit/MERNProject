const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const controller = require("../controllers/subscription.controller");

router.get(
    "/subscriptions",
    auth,
    role("admin"),
    controller.allSubscriptions
);

module.exports = router;
