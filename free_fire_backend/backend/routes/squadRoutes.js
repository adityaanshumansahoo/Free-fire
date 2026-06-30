const express = require('express');
const router = express.Router();
const {
  getSquads,
  getSquadById,
  createSquad,
  updateSquad,
  deleteSquad,
} = require('../controllers/squadController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getSquads);
router.get('/:id', getSquadById);
router.post('/', createSquad);
router.put('/:id', updateSquad);
router.delete('/:id', deleteSquad);

module.exports = router;
