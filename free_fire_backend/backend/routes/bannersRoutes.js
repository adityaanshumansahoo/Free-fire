const express = require('express');
const router = express.Router();
const {
  getBanners,
  updateBanners,
  uploadHomeVideo,
  setHomeVideoUrl,
  removeHomeVideo,
} = require('../controllers/bannersController');
const { protect, adminOnly } = require('../middleware/auth');
const { uploadVideo } = require('../middleware/upload');

// public
router.get('/', getBanners);

// admin only
router.put('/', protect, adminOnly, updateBanners);
router.post('/video/upload', protect, adminOnly, uploadVideo.single('video'), uploadHomeVideo);
router.put('/video/url', protect, adminOnly, setHomeVideoUrl);
router.delete('/video', protect, adminOnly, removeHomeVideo);

module.exports = router;
