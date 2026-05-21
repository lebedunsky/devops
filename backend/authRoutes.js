const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const SECRET = process.env.JWT_SECRET;

router.post("/login", (req, res) => {
  const { login, password } = req.body;

  if (login !== "admin" || password !== "1234") {
    return res.status(401).json({
      error: "Invalid credentials"
    });
  }

  const token = jwt.sign(
    {
      login: "admin",
      role: "admin"
    },
    SECRET,
    {
      expiresIn: "1h"
    }
  );

  res.json({ token });
});

module.exports = router;