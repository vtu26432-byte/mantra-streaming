const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const { authMiddleware } = require('../middleware/authMiddleware');

// Mock Payment and Subscription Activation
router.post('/activate', authMiddleware, async (req, res) => {
    try {
        const { planType, price, durationMonths } = req.body;
        const userId = req.user.id;

        const startDate = new Date();
        const expiryDate = new Date();
        expiryDate.setMonth(startDate.getMonth() + (durationMonths || 1));

        // Create subscription record
        const subscription = await Subscription.create({
            userId,
            planType,
            price,
            startDate,
            expiryDate,
            status: 'active'
        });

        // Update User Profile
        await req.user.update({
            plan: planType,
            startDate,
            expiryDate
        });

        res.json({ message: 'Subscription activated successfully!', subscription });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Cancel Subscription
router.post('/cancel', authMiddleware, async (req, res) => {
    try {
        await req.user.update({
            plan: 'None'
        });
        res.json({ message: 'Subscription cancelled' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
