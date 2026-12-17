const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { validateRegister } = require("../validators");

const router = express.Router();

const signToken = user =>
  jwt.sign({ sub: String(user._id) }, process.env.JWT_SECRET, { expiresIn: "2h" });

const publicUser = user => ({ id: String(user._id), name: user.name, email: user.email });

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const errors = validateRegister(req.body);
    if (errors.length) return res.status(400).json({ error: errors[0], errors });

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();

    if (await User.findOne({ email })) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10); // salted hash
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json({ user: publicUser(user), token: signToken(user) });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const match = user ? await bcrypt.compare(password, user.passwordHash) : false;
    if (!match) return res.status(401).json({ error: "Invalid email or password" }); // same message for both cases

    res.status(200).json({ user: publicUser(user), token: signToken(user) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
