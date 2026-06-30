const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    // userId can be a specific User ObjectId (stored as string) or the literal 'all'
    userId: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['payment_approved', 'payment_rejected', 'room_released', 'winner_announced', 'info'],
      default: 'info',
    },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

module.exports = mongoose.model('Notification', notificationSchema);
