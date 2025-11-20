const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Config = require('../models/Config');

// POST /register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // Generate unique referral code
    const namePrefix = name.substring(0, 4).toUpperCase().padEnd(4, 'X');
    const randomNumber = Math.floor(10000 + Math.random() * 90000);
    const referralCode = `${namePrefix}${randomNumber}`;

    // Create new user
    const user = new User({
      name,
      email,
      password,
      referralCode
    });

    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        referralCode: user.referralCode,
        coins: user.coins
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /apply-referral
router.post('/apply-referral', async (req, res) => {
  try {
    const { userId, referralCode } = req.body;

    // Validate input
    if (!userId || !referralCode) {
      return res.status(400).json({ message: 'userId and referralCode are required' });
    }

    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if user already used a referral
    if (user.usedReferral) {
      return res.status(400).json({ message: 'You have already used a referral code' });
    }

    // Check if user is trying to use their own referral code
    if (user.referralCode === referralCode) {
      return res.status(400).json({ message: 'Cannot use your own referral code' });
    }

    // Check if referral code exists
    const referrer = await User.findOne({ referralCode });
    if (!referrer) {
      return res.status(404).json({ message: 'Invalid referral code' });
    }

    // Get reward coins from config
    const config = await Config.findOne();
    if (!config) {
      return res.status(500).json({ message: 'Config not found' });
    }

    // Update user
    user.coins += config.rewardCoins;
    user.usedReferral = true;
    await user.save();

    res.status(200).json({
      message: 'Referral applied successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        coins: user.coins,
        usedReferral: user.usedReferral
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
