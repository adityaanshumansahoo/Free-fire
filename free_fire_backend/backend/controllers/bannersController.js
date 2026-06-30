const Banners = require('../models/Banners');
const cloudinary = require('../config/cloudinary');

const getOrCreateBanners = async () => {
  let banners = await Banners.findOne();
  if (!banners) banners = await Banners.create({});
  return banners;
};

// GET /api/banners (public)
exports.getBanners = async (req, res) => {
  try {
    const banners = await getOrCreateBanners();
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch banners', error: err.message });
  }
};

// PUT /api/banners (admin only) - update image banner URLs (homeBanner, tournamentBanner, popupBanner)
exports.updateBanners = async (req, res) => {
  try {
    const banners = await getOrCreateBanners();
    const { homeBanner, tournamentBanner, popupBanner } = req.body;

    if (homeBanner !== undefined) banners.homeBanner = homeBanner;
    if (tournamentBanner !== undefined) banners.tournamentBanner = tournamentBanner;
    if (popupBanner !== undefined) banners.popupBanner = popupBanner;

    await banners.save();
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update banners', error: err.message });
  }
};

// POST /api/banners/video/upload (admin only) - upload a video file via multipart/form-data, field name "video"
exports.uploadHomeVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No video file uploaded' });
    }

    const banners = await getOrCreateBanners();

    // remove old uploaded video from Cloudinary if one exists
    if (banners.homeVideo?.type === 'upload' && banners.homeVideo.cloudinaryId) {
      await cloudinary.uploader
        .destroy(banners.homeVideo.cloudinaryId, { resource_type: 'video' })
        .catch(() => {});
    }

    banners.homeVideo = {
      type: 'upload',
      url: req.file.path, // secure_url provided by multer-storage-cloudinary
      cloudinaryId: req.file.filename, // public_id
    };
    await banners.save();

    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Failed to upload video', error: err.message });
  }
};

// PUT /api/banners/video/url (admin only) - set an external video URL (e.g. YouTube link)
exports.setHomeVideoUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ message: 'A video URL is required' });

    const banners = await getOrCreateBanners();

    // clean up any previously uploaded video asset since it's being replaced by a URL
    if (banners.homeVideo?.type === 'upload' && banners.homeVideo.cloudinaryId) {
      await cloudinary.uploader
        .destroy(banners.homeVideo.cloudinaryId, { resource_type: 'video' })
        .catch(() => {});
    }

    banners.homeVideo = { type: 'url', url, cloudinaryId: '' };
    await banners.save();

    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Failed to set video URL', error: err.message });
  }
};

// DELETE /api/banners/video (admin only) - remove the home screen video
exports.removeHomeVideo = async (req, res) => {
  try {
    const banners = await getOrCreateBanners();

    if (banners.homeVideo?.type === 'upload' && banners.homeVideo.cloudinaryId) {
      await cloudinary.uploader
        .destroy(banners.homeVideo.cloudinaryId, { resource_type: 'video' })
        .catch(() => {});
    }

    banners.homeVideo = { type: 'none', url: '', cloudinaryId: '' };
    await banners.save();

    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove video', error: err.message });
  }
};
