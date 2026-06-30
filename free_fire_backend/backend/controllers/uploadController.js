// POST /api/upload/image  (field name "image") - returns the Cloudinary URL for use in any form
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file uploaded' });
    }
    res.json({ url: req.file.path, cloudinaryId: req.file.filename });
  } catch (err) {
    res.status(500).json({ message: 'Failed to upload image', error: err.message });
  }
};
