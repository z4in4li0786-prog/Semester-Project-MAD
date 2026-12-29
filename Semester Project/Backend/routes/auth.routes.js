const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
};

router.post('/login', async (req, res) => {
  let { username, password } = req.body;

  if (typeof username === 'string') username = username.trim();

  if (typeof username !== 'string' || !username || typeof password !== 'string' || !password) {
    return res.status(400).json({ message: 'Username aur password zaroori hai' });
  }

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Username ya password galat hai' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Username ya password galat hai' });
    }

    return res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      token: generateToken(user._id, user.role)
    });

  } catch (error) {
    console.error("SERVER ERROR:", error);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;