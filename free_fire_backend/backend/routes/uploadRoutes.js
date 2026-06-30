const express = require('express');
const router = express.Router();
const { uploadImage } = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const { uploadImage: uploadImageMiddleware } = require('../middleware/upload');

router.post('/image', protect, uploadImageMiddleware.single('image'), uploadImage);

module.exports = router;
