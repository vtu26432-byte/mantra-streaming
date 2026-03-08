const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Content = sequelize.define('Content', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    thumbnail: { type: DataTypes.STRING, allowNull: false },
    videoUrl: { type: DataTypes.STRING, allowNull: false },
    requiredTier: { type: DataTypes.ENUM('Basic', 'Standard', 'Premium'), defaultValue: 'Basic' },
    category: { type: DataTypes.STRING, defaultValue: 'Movie' }
});

module.exports = Content;
