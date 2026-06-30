const express = require('express');
const router = express.Router();
const { getRules, updateRules } = require('../controllers/rulesController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getRules);
router.put('/', protect, adminOnly, updateRules);

module.exports = router;
