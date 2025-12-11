const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  // Expect header format: "Bearer <token>"
  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ message: "Invalid token format." });
  }

  const token = parts[1];

  try {
    // Verify JWT using secret from environment variable (fallback to "SECRET123")
    const verified = jwt.verify(token, process.env.JWT_SECRET || "SECRET123");
    req.user = verified; // attach decoded payload to request
    next();
  } catch (err) {
    console.error("JWT verification error:", err.message);
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = verifyToken;
