const express = require('express');
const router = express.Router();
const Content = require('../models/Content');
const { authMiddleware } = require('../middleware/authMiddleware');
const { Op } = require('sequelize');

// Get content based on subscription tier
router.get('/', authMiddleware, async (req, res) => {
    try {
        const userTier = req.user.plan;
        let where = {};

        if (userTier === 'Basic') {
            where = { requiredTier: 'Basic' };
        } else if (userTier === 'Standard') {
            where = { requiredTier: { [Op.in]: ['Basic', 'Standard'] } };
        } else if (userTier === 'Premium') {
            where = {}; // All content
        } else if (req.user.role === 'admin') {
            where = {}; // Admin sees all
        } else {
            return res.status(403).json({ message: 'No active subscription' });
        }

        const content = await Content.findAll({ where });
        res.json(content);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Add Content
router.post('/add', authMiddleware, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
    try {
        const newContent = await Content.create(req.body);
        res.status(201).json(newContent);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
