const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ roadmap: user.roadmap });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;