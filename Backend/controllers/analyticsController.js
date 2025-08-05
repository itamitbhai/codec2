// controllers/analyticsController.js
const express = require('express');
const router = express.Router();
const twitterService = require('../services/TwitterService');
const instagramService = require('../services/InstagramService');

router.get('/api/analytics/:platform', async (req, res) => {
  const { platform } = req.params;
  const userId = req.user?.id || 1; // fallback for demo/testing

  try {
    let data;

    if (platform === 'twitter') {
      data = await twitterService.getTwitterAnalytics(userId);
    } else if (platform === 'instagram') {
      data = await instagramService.getInstagramAnalytics(userId);
    } else {
      return res.status(400).json({ error: 'Unsupported platform' });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
