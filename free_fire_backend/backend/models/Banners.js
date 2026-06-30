const mongoose = require('mongoose');

const bannersSchema = new mongoose.Schema(
  {
    homeBanner: { type: String, default: '' },
    tournamentBanner: { type: String, default: '' },
    popupBanner: { type: String, default: '' },

    // Home screen video: either an uploaded Cloudinary video or an external URL (e.g. YouTube)
    homeVideo: {
      type: { type: String, enum: ['upload', 'url', 'none'], default: 'none' },
      url: { type: String, default: '' },
      cloudinaryId: { type: String, default: '' }, // used to delete the asset when replaced
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Banners', bannersSchema);
