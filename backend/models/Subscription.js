const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Subscription = sequelize.define('Subscription', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { 
        type: DataTypes.INTEGER, 
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    planType: { type: DataTypes.ENUM('Basic', 'Standard', 'Premium'), allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    startDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    expiryDate: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM('active', 'expired', 'cancelled'), defaultValue: 'active' }
});

module.exports = Subscription;
