const express = require('express');
const router = express.Router();
const {
  getTournaments,
  getTournamentById,
  createTournament,
  updateTournament,
  updateTournamentStatus,
  updateRoomCredentials,
  deleteTournament,
} = require('../controllers/tournamentController');
const { protect, adminOnly } = require('../middleware/auth');

// public
router.get('/', getTournaments);
router.get('/:id', getTournamentById);

// admin only
router.post('/', protect, adminOnly, createTournament);
router.put('/:id', protect, adminOnly, updateTournament);
router.patch('/:id/status', protect, adminOnly, updateTournamentStatus);
router.patch('/:id/room', protect, adminOnly, updateRoomCredentials);
router.delete('/:id', protect, adminOnly, deleteTournament);

module.exports = router;
