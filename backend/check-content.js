const { sequelize } = require('./config/db');
const Content = require('./models/Content');
async function check() {
    try {
        const count = await Content.count();
        console.log('Total Content in DB:', count);
        const content = await Content.findAll();
        console.log('Content Titles:', content.map(c => c.title));
    } catch (err) {
        console.error('Check failed:', err.message);
    }
    process.exit();
}
check();
