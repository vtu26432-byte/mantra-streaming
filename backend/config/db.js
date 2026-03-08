const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

let sequelize;

if (process.env.DATABASE_URL) {
    sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            ssl: {
                rejectUnauthorized: false // Often needed for cloud DBs
            }
        }
    });
} else {
    sequelize = new Sequelize(
        process.env.DB_NAME || 'subscription_engine',
        process.env.DB_USER || 'root',
        process.env.DB_PASS || '',
        {
            host: process.env.DB_HOST || 'localhost',
            dialect: 'mysql',
            logging: false
        }
    );
}

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('MySQL Connected (XAMPP)');
    } catch (err) {
        console.error('MySQL Connection Error:', err.message);
        console.log('Ensure XAMPP MySQL is running and database "subscription_engine" exists.');
    }
};

module.exports = { sequelize, connectDB };
