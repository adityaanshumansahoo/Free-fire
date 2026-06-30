const Rules = require('../models/Rules');

const getOrCreateRules = async () => {
  let rules = await Rules.findOne();
  if (!rules) rules = await Rules.create({ homeRules: [], announcements: [] });
  return rules;
};

// GET /api/rules (public)
exports.getRules = async (req, res) => {
  try {
    const rules = await getOrCreateRules();
    res.json(rules);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch rules', error: err.message });
  }
};

// PUT /api/rules (admin only)
exports.updateRules = async (req, res) => {
  try {
    const rules = await getOrCreateRules();
    const { homeRules, announcements } = req.body;

    if (homeRules !== undefined) rules.homeRules = homeRules;
    if (announcements !== undefined) rules.announcements = announcements;

    await rules.save();
    res.json(rules);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update rules', error: err.message });
  }
};
