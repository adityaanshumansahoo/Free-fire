const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    banner: { type: String },
    mode: { type: String },
    map: { type: String },
    date: { type: String },
    time: { type: String },
    entryFee: { type: Number, default: 0 },
    prizePool: { type: Number, default: 0 },
    registrationOpen: { type: String },
    registrationClose: { type: String },
    maxTeams: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['upcoming', 'live', 'completed', 'cancelled'],
      default: 'upcoming',
    },
    prizes: {
      first: { type: Number, default: 0 },
      second: { type: Number, default: 0 },
      third: { type: Number, default: 0 },
    },
    rules: [{ type: String }],
    roomId: { type: String, default: '' },
    roomPassword: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tournament', tournamentSchema);
