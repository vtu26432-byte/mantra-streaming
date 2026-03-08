const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Content = require('../models/Content');
const Subscription = require('../models/Subscription');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { sequelize } = require('../config/db');

// Get all users
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get detailed stats
router.get('/stats', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const totalUsers = await User.count();
        const activeSubscribers = await User.count({ where: { plan: { [require('sequelize').Op.ne]: 'None' } } });
        const revenue = await Subscription.sum('price');

        res.json({
            totalUsers,
            activeSubscribers,
            revenue: revenue || 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update content
router.put('/content/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const content = await Content.findByPk(req.params.id);
        if (!content) return res.status(404).json({ message: 'Content not found' });
        await content.update(req.body);
        res.json(content);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete content
router.delete('/content/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const content = await Content.findByPk(req.params.id);
        if (!content) return res.status(404).json({ message: 'Content not found' });
        await content.destroy();
        res.json({ message: 'Content deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
