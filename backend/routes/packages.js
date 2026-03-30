const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

// Get all packages
router.get('/', async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Seed initial data (optional, for development)
router.post('/seed', async (req, res) => {
  try {
    const packages = [
      {
        name: "Starter",
        price: "Free",
        period: "forever",
        description: "Perfect for new businesses getting started",
        icon: "Zap",
        features: [
          "Basic business listing",
          "Up to 5 photos",
          "10 leads/month",
          "Standard support",
          "Basic analytics",
        ],
        popular: false,
        cta: "Get Started Free",
        variant: "outline",
      },
      {
        name: "Professional",
        price: "₹1,500",
        period: "/month",
        description: "For growing businesses wanting more visibility",
        icon: "Crown",
        features: [
          "Featured listing",
          "Unlimited photos & videos",
          "100 leads/month",
          "Priority support",
          "Advanced analytics",
          "Marketing post tools",
          "Lead management CRM",
        ],
        popular: true,
        cta: "Start 14-Day Trial",
        variant: "hero",
      },
      {
        name: "Enterprise",
        price: "₹12,000",
        period: "/month",
        description: "Maximum exposure for established businesses",
        icon: "Rocket",
        features: [
          "Premium listing + badge",
          "Unlimited everything",
          "Unlimited leads",
          "Dedicated manager",
          "Custom analytics & reports",
          "Ad campaign tools",
          "API access",
          "Multi-location support",
        ],
        popular: false,
        cta: "Contact Sales",
        variant: "outline",
      },
    ];

    await Package.insertMany(packages);
    res.json({ message: 'Packages seeded successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;