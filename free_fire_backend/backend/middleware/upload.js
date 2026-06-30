const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

// Image uploads (squad player screenshots, payment proofs, banners)
const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'free_fire_arena/images',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    resource_type: 'image',
    transformation: [{ width: 1600, crop: 'limit' }],
  },
});

// Video uploads (home screen video)
const videoStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'free_fire_arena/videos',
    allowed_formats: ['mp4', 'mov', 'webm', 'mkv'],
    resource_type: 'video',
  },
});

const uploadImage = multer({
  storage: imageStorage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB
});

const uploadVideo = multer({
  storage: videoStorage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
});

module.exports = { uploadImage, uploadVideo };
