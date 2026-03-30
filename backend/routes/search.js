const express = require('express');
const router = express.Router();
const Business = require('../models/Business');

// Search businesses by name or category
router.get('/', async (req, res) => {
  try {
    const { query, category } = req.query;
    let searchFilter = { isApproved: true };

    if (query) {
      searchFilter.$or = [
        { businessName: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } },
      ];
    }

    if (category) {
      searchFilter.category = { $regex: category, $options: 'i' };
    }

    const businesses = await Business.find(searchFilter)
      .select('-password')
      .limit(20);

    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Error searching businesses', error: error.message });
  }
});

// Get popular businesses
router.get('/popular', async (req, res) => {
  try {
    const businesses = await Business.find({ isApproved: true })
      .select('-password')
      .sort({ rating: -1, createdAt: -1 })
      .limit(8);

    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching popular businesses', error: error.message });
  }
});

module.exports = router;
