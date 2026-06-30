const Tournament = require('../models/Tournament');
const Payment = require('../models/Payment');
const Notification = require('../models/Notification');

// GET /api/tournaments  (public)
exports.getTournaments = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const tournaments = await Tournament.find(filter).sort({ createdAt: -1 });
    res.json(tournaments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tournaments', error: err.message });
  }
};

// GET /api/tournaments/:id (public)
exports.getTournamentById = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
    res.json(tournament);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tournament', error: err.message });
  }
};

// POST /api/tournaments (admin only)
exports.createTournament = async (req, res) => {
  try {
    const tournament = await Tournament.create(req.body);
    res.status(201).json(tournament);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create tournament', error: err.message });
  }
};

// PUT /api/tournaments/:id (admin only) - general edit
exports.updateTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
    res.json(tournament);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update tournament', error: err.message });
  }
};

// PATCH /api/tournaments/:id/status (admin only) - quick match status update
exports.updateTournamentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['upcoming', 'live', 'completed', 'cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${allowed.join(', ')}` });
    }

    const tournament = await Tournament.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });

    res.json(tournament);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update status', error: err.message });
  }
};

// PATCH /api/tournaments/:id/room (admin only) - release room id/password + notify approved users
exports.updateRoomCredentials = async (req, res) => {
  try {
    const { roomId, roomPassword } = req.body;

    const tournament = await Tournament.findByIdAndUpdate(
      req.params.id,
      { roomId, roomPassword },
      { new: true }
    );
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });

    const approvedPayments = await Payment.find({
      tournamentId: tournament._id,
      status: 'Approved',
    });

    if (approvedPayments.length > 0) {
      const notifs = approvedPayments.map((p) => ({
        userId: String(p.userId),
        title: 'Room Details Released 🔑',
        message: `Room details for "${tournament.title}" are available: ID: ${roomId}, Password: ${roomPassword}. Game starts shortly!`,
        type: 'room_released',
      }));
      await Notification.insertMany(notifs);
    }

    res.json(tournament);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update room credentials', error: err.message });
  }
};

// DELETE /api/tournaments/:id (admin only)
exports.deleteTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findByIdAndDelete(req.params.id);
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });
    res.json({ message: 'Tournament deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete tournament', error: err.message });
  }
};
