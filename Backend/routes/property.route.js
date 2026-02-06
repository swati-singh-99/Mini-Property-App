const express = require("express");
const router = express.Router();
const {
  addProperty,
  getAllProperties,
  showInterest,
} = require("../controllers/property.controller");
const auth = require("../middlewares/auth.middleware");
const upload = require("../middlewares/uploads");

router.get("/", getAllProperties);
router.post("/", auth, upload.single("image"), addProperty);
router.post("/interest/:id", auth, showInterest);

module.exports = router;
