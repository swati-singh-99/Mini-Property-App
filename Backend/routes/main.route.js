const express = require("express");
const router = express.Router();

// Import all route modules
const userRoute = require("./user.route");
const propertyRoute = require("./property.route");

router.use("/user", userRoute);
router.use("/property", propertyRoute);

module.exports = router;
