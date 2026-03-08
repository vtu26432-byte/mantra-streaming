const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Serve Static Frontend Files
app.use(express.static(path.join(__dirname, '../frontend')));

// Database Connection and Model Sync
connectDB();
sequelize.sync({ alter: true }) // Sync models with database
    .then(() => console.log('Sequelize Models Synced'))
    .catch(err => console.error('Sequelize Sync Error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/content', require('./routes/content'));
app.use('/api/subscriptions', require('./routes/subscriptions'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
