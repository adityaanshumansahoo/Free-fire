const express = require('express');
const router = express.Router();
const {
  getMyNotifications,
  markNotificationRead,
  markAllRead,
  composeNotification,
} = require('../controllers/notificationController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect);

router.get('/', getMyNotifications);
router.patch('/read-all', markAllRead);
router.patch('/:id/read', markNotificationRead);
router.post('/compose', adminOnly, composeNotification);

module.exports = router;
