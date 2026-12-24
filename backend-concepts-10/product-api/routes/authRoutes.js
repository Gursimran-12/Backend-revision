
const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");
const validate = require("../middleware/validateMiddleware");

const {
  registerSchema,
  loginSchema
} = require("../validators/authValidator");

// Register a new user
router.post(
  "/register",
  validate(registerSchema, "body"),
  authController.register
);

// Login an existing user
router.post(
  "/login",
  validate(loginSchema, "body"),
  authController.login
);

module.exports = router;
