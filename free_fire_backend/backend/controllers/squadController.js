const Squad = require('../models/Squad');

// GET /api/squads  (admin: all squads, user: only their own unless ?all=true is blocked for non-admins)
exports.getSquads = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
    const squads = await Squad.find(filter).sort({ createdAt: -1 });
    res.json(squads);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch squads', error: err.message });
  }
};

// GET /api/squads/:id
exports.getSquadById = async (req, res) => {
  try {
    const squad = await Squad.findById(req.params.id);
    if (!squad) return res.status(404).json({ message: 'Squad not found' });

    if (req.user.role !== 'admin' && String(squad.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(squad);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch squad', error: err.message });
  }
};

// POST /api/squads
exports.createSquad = async (req, res) => {
  try {
    const squad = await Squad.create({ ...req.body, userId: req.user._id });
    res.status(201).json(squad);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create squad', error: err.message });
  }
};

// PUT /api/squads/:id
exports.updateSquad = async (req, res) => {
  try {
    const squad = await Squad.findById(req.params.id);
    if (!squad) return res.status(404).json({ message: 'Squad not found' });

    if (req.user.role !== 'admin' && String(squad.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Object.assign(squad, req.body);
    await squad.save();
    res.json(squad);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update squad', error: err.message });
  }
};

// DELETE /api/squads/:id
exports.deleteSquad = async (req, res) => {
  try {
    const squad = await Squad.findById(req.params.id);
    if (!squad) return res.status(404).json({ message: 'Squad not found' });

    if (req.user.role !== 'admin' && String(squad.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await squad.deleteOne();
    res.json({ message: 'Squad deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete squad', error: err.message });
  }
};
