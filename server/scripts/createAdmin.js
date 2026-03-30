require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/worknest', { dbName: 'worknest' });
        console.log('MongoDB Connected');

        const email = 'admin@worknest.com';
        const password = 'admin123';

        let user = await User.findOne({ email });
        if (user) {
            console.log('Admin user already exists');
            user.role = 'admin'; // Ensure role is admin
            await user.save();
            console.log('User updated to Admin');
        } else {
            const salt = await bcrypt.genSalt(10);
            const password_hash = await bcrypt.hash(password, salt);

            user = new User({
                name: 'System Admin',
                email,
                password_hash,
                role: 'admin',
                profile: { company_name: 'WorkNest HQ' }
            });
            await user.save();
            console.log('Admin user created');
        }

        console.log(`\nDefault Admin Credentials:\nEmail: ${email}\nPassword: ${password}\n`);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createAdmin();
