// Run with: npm run seed
// Creates an admin account (from .env) and loads sample data so the app isn't empty on first run.
require('dotenv').config();
require('../config/mongoosePlugin'); // must load before any models are required
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Settings = require('../models/Settings');
const Banners = require('../models/Banners');
const Rules = require('../models/Rules');

const seed = async () => {
  await connectDB();

  // 1. Create admin account if it doesn't exist
  const adminMobile = process.env.ADMIN_MOBILE || '9999999999';
  let admin = await User.findOne({ mobile: adminMobile });
  if (!admin) {
    admin = await User.create({
      name: process.env.ADMIN_NAME || 'Super Admin',
      mobile: adminMobile,
      password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
      role: 'admin',
    });
    console.log(`Admin account created. Mobile: ${adminMobile}`);
  } else {
    console.log('Admin account already exists, skipping.');
  }

  // 2. Seed default settings if none exist
  const settingsExists = await Settings.findOne();
  if (!settingsExists) {
    await Settings.create({
      logo: '🔥 FF ARENA',
      name: 'Free Fire Arena Esports',
      primaryColor: '#a855f7',
      secondaryColor: '#00f0ff',
      footerText: '© 2026 Free Fire Arena Esports. All rights reserved. Not affiliated with Garena.',
      socialLinks: {
        telegram: 'https://t.me/freefire_arena',
        whatsapp: 'https://wa.me/919999999999',
        youtube: 'https://youtube.com/c/freefire_arena',
        instagram: 'https://instagram.com/freefire_arena',
      },
    });
    console.log('Default settings created.');
  }

  // 3. Seed default banners doc (video starts empty - set it from the admin panel)
  const bannersExists = await Banners.findOne();
  if (!bannersExists) {
    await Banners.create({});
    console.log('Default banners document created.');
  }

  // 4. Seed default rules doc
  const rulesExists = await Rules.findOne();
  if (!rulesExists) {
    await Rules.create({
      homeRules: [
        'Players must register their squads with correct Free Fire UIDs.',
        'Hacking, scripting, or exploiting glitches results in a permanent ban.',
      ],
      announcements: [],
    });
    console.log('Default rules document created.');
  }

  console.log('Seeding complete.');
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
