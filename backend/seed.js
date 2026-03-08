const { sequelize } = require('./config/db');
const User = require('./models/User');
const Content = require('./models/Content');
const Subscription = require('./models/Subscription'); // Import all models
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to MySQL for seeding...');

        // Disable foreign key checks for clean wipe
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
        await sequelize.sync({ force: true }); 
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('Database resynced (tables cleared).');

        // Create Admin
        const admin = await User.create({
            name: 'System Admin',
            email: 'admin@mantra.com',
            password: '0987',
            role: 'admin'
        });
        console.log('Admin created: admin@mantra.com / adminpassword123');

        // Create initial content (Telugu Movies Only)
        const content = [
            {
                title: 'Baahubali 2: The Conclusion',
                description: 'When Shiva, the son of Bahubali, learns about his heritage, he begins to look for answers.',
                thumbnail: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
                requiredTier: 'Basic',
                category: 'Telugu Movie'
            },
            {
                title: 'RRR (Rise Roar Revolt)',
                description: 'A fictional story about two legendary revolutionaries and their journey away from home.',
                thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644ef8467?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/ElephantsDream_201408/ElephantsDream.mp4',
                requiredTier: 'Standard',
                category: 'Telugu Movie'
            },
            {
                title: 'Pushpa: The Rise',
                description: 'Violence erupts between red sandalwood smugglers and the police in the Seshachalam forests.',
                thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/Sintel/Sintel.mp4',
                requiredTier: 'Premium',
                category: 'Telugu Movie'
            },
            {
                title: 'Ala Vaikunthapurramuloo',
                description: 'A middle-class man discovers he was swapped at birth with a wealthy businessman\'s son.',
                thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
                requiredTier: 'Basic',
                category: 'Telugu Movie'
            },
            {
                title: 'Karthikeya 2',
                description: 'A young doctor sets out on a quest to find the truth about an ancient relic.',
                thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/ElephantsDream_201408/ElephantsDream.mp4',
                requiredTier: 'Standard',
                category: 'Telugu Movie'
            },
            {
                title: 'Major',
                description: 'Based on the life of Major Sandeep Unnikrishnan, who was martyred during the 2008 Mumbai attacks.',
                thumbnail: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=400',
                videoUrl: 'https://archive.org/download/Sintel/Sintel.mp4',
                requiredTier: 'Premium',
                category: 'Telugu Movie'
            }
        ];

        await Content.bulkCreate(content);
        console.log('Exclusively Telugu content added.');

        process.exit();
    } catch (err) {
        console.error('Seeding Error:', err);
        process.exit(1);
    }
};

seedData();
