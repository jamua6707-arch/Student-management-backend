const express = require("express");
const { login, me } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const validate = require("../utils/validate");
const { loginSchema } = require("../validators/schemas");

const router = express.Router();

router.post("/login", validate(loginSchema), login);
router.get("/me", protect, me);

module.exports = router;
