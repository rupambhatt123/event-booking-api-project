// routes/authRoutes.js
const express = require('express');
const router = express.Router();

// Dummy route just for testing
router.get('/', (req, res) => {
  res.send('Auth route is working');
});

module.exports = router;
