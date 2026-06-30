const mongoose = require('mongoose');

const rulesSchema = new mongoose.Schema(
  {
    homeRules: [{ type: String }],
    announcements: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rules', rulesSchema);
