const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function createDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || ''
    });

    try {
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'subscription_engine'}\`;`);
        console.log('Database created or already exists.');
    } catch (err) {
        console.error('Error creating database:', err.message);
    } finally {
        await connection.end();
    }
}

createDatabase();
