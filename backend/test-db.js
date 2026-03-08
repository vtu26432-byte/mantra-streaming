const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = new Sequelize('', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

async function test() {
    try {
        await sequelize.authenticate();
        console.log('Connection to MySQL successful (no DB specified).');
        process.exit(0);
    } catch (err) {
        console.error('Connection failed:', err.message);
        process.exit(1);
    }
}
test();
