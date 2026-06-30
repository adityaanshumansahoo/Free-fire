const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
  {
    tournamentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament', required: true },
    tournamentTitle: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    squadName: { type: String },
    position: { type: Number },
    kills: { type: Number, default: 0 },
    winningAmount: { type: Number, default: 0 },
    status: { type: String, enum: ['Completed', 'Disqualified'], default: 'Completed' },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Result', resultSchema);
