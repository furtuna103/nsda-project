const express = require("express");
const { registerUser, loginUser, checkUser } = require("../controllers/userController");
const verifyToken = require("../controllers/middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post('/register', registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/check", verifyToken, checkUser);


module.exports = router;
