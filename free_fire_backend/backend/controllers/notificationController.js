const Notification = require('../models/Notification');
const Payment = require('../models/Payment');
const User = require('../models/User');

// GET /api/notifications (current user's notifications, including 'all' broadcasts)
exports.getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [{ userId: String(req.user._id) }, { userId: 'all' }],
    }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch notifications', error: err.message });
  }
};

// PATCH /api/notifications/:id/read
exports.markNotificationRead = async (req, res) => {
  try {
    const notif = await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!notif) return res.status(404).json({ message: 'Notification not found' });
    res.json(notif);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update notification', error: err.message });
  }
};

// PATCH /api/notifications/read-all
exports.markAllRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { $or: [{ userId: String(req.user._id) }, { userId: 'all' }] },
      { read: true }
    );
    res.json({ message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update notifications', error: err.message });
  }
};

// POST /api/notifications/compose (admin only) - send to all / a tournament's registrants / specific user
exports.composeNotification = async (req, res) => {
  try {
    const { target, tournamentId, userId, title, message } = req.body;
    let affectedUsers = [];

    if (target === 'all') {
      affectedUsers = ['all'];
    } else if (target === 'tournament') {
      const payments = await Payment.find({ tournamentId });
      affectedUsers = [...new Set(payments.map((p) => String(p.userId)))];
    } else if (target === 'specific') {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ message: 'User not found' });
      affectedUsers = [String(user._id)];
    } else {
      return res.status(400).json({ message: 'Invalid target' });
    }

    const docs = affectedUsers.map((uId) => ({
      userId: uId,
      title,
      message,
      type: 'info',
    }));

    const created = await Notification.insertMany(docs);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: 'Failed to send notification', error: err.message });
  }
};
