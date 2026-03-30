const express = require('express');
const router = express.Router();
const Business = require('../models/Business');
const jwt = require('jsonwebtoken');

// Register business
router.post('/register', async (req, res) => {
  try {
    const { businessName, email, password, phone, category, contactPerson, address, website } = req.body;

    // Validate required fields
    if (!businessName || !email || !password || !phone || !category) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    // Check if business already exists
    const existingBusiness = await Business.findOne({ email });
    if (existingBusiness) {
      return res.status(400).json({ message: 'Business email already registered' });
    }

    // Create new business
    const business = new Business({
      businessName,
      email,
      password,
      phone,
      category,
      contactPerson,
      address,
      website,
    });

    await business.save();

    // Generate JWT token
    const token = jwt.sign({ businessId: business._id, email: business.email }, process.env.JWT_SECRET || 'your_jwt_secret', {
      expiresIn: '7d',
    });

    res.status(201).json({
      message: 'Business registered successfully',
      token,
      business: {
        id: business._id,
        businessName: business.businessName,
        email: business.email,
        category: business.category,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error registering business', error: error.message });
  }
});

// Login business
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find business by email
    const business = await Business.findOne({ email });
    if (!business) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await business.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign({ businessId: business._id, email: business.email }, process.env.JWT_SECRET || 'your_jwt_secret', {
      expiresIn: '7d',
    });

    res.json({
      message: 'Login successful',
      token,
      business: {
        id: business._id,
        businessName: business.businessName,
        email: business.email,
        category: business.category,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// Get business profile
router.get('/profile/:businessId', async (req, res) => {
  try {
    const business = await Business.findById(req.params.businessId).select('-password');
    if (!business) {
      return res.status(404).json({ message: 'Business not found' });
    }
    res.json(business);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching business', error: error.message });
  }
});

// Get all approved businesses
router.get('/', async (req, res) => {
  try {
    const businesses = await Business.find({ isApproved: true }).select('-password');
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching businesses', error: error.message });
  }
});

// Get businesses by category
router.get('/category/:category', async (req, res) => {
  try {
    const businesses = await Business.find({ 
      category: req.params.category,
      isApproved: true 
    }).select('-password');
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching businesses', error: error.message });
  }
});

module.exports = router;
