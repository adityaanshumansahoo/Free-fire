const express = require('express');
const router = express.Router();
const {
  getResults,
  publishResult,
  updateResult,
  deleteResult,
} = require('../controllers/resultController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, getResults);
router.post('/', protect, adminOnly, publishResult);
router.put('/:id', protect, adminOnly, updateResult);
router.delete('/:id', protect, adminOnly, deleteResult);

module.exports = router;
