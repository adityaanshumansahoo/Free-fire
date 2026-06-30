const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    uid: { type: String, required: true },
    mobile: { type: String },
    gender: { type: String },
    screenshot: { type: String },
  },
  { _id: false }
);

const squadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    gameMode: { type: String, default: 'Battle Royale' },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    players: [playerSchema],
    createdDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Squad', squadSchema);
