const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    logo: { type: String, default: '🔥 FF ARENA' },
    name: { type: String, default: 'Free Fire Arena Esports' },
    primaryColor: { type: String, default: '#a855f7' },
    secondaryColor: { type: String, default: '#00f0ff' },
    footerText: { type: String, default: '' },
    socialLinks: {
      telegram: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
      youtube: { type: String, default: '' },
      instagram: { type: String, default: '' },
    },
    privacyPolicy: { type: String, default: '' },
    termsOfService: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
