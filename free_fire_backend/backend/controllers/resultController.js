const Result = require('../models/Result');
const Notification = require('../models/Notification');

// GET /api/results (public list, or filter by user)
exports.getResults = async (req, res) => {
  try {
    const filter = req.query.mine === 'true' ? { userId: req.user._id } : {};
    const results = await Result.find(filter).sort({ publishedAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch results', error: err.message });
  }
};

// POST /api/results (admin only) - publish a match result
exports.publishResult = async (req, res) => {
  try {
    const result = await Result.create(req.body);

    await Notification.create({
      userId: String(result.userId),
      title: 'Results Published 🏆',
      message: `Results for "${result.tournamentTitle}" are live! Your squad finished at rank #${result.position} with ${result.kills} kills.`,
      type: 'winner_announced',
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to publish result', error: err.message });
  }
};

// PUT /api/results/:id (admin only)
exports.updateResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!result) return res.status(404).json({ message: 'Result not found' });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update result', error: err.message });
  }
};

// DELETE /api/results/:id (admin only)
exports.deleteResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ message: 'Result not found' });
    res.json({ message: 'Result deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete result', error: err.message });
  }
};
