const { sequelize } = require('./config/db');
const Content = require('./models/Content');
async function check() {
    try {
        const item = await Content.findOne({ where: { title: 'liger' } });
        console.log('Liger Details:', JSON.stringify(item, null, 2));
    } catch (err) {
        console.error('Check failed:', err.message);
    }
    process.exit();
}
check();
