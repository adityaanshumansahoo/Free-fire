const express = require('express');
const router = express.Router();
const {
  getPayments,
  createPayment,
  approvePayment,
  rejectPayment,
} = require('../controllers/paymentController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect);

router.get('/', getPayments);
router.post('/', createPayment);
router.patch('/:id/approve', adminOnly, approvePayment);
router.patch('/:id/reject', adminOnly, rejectPayment);

module.exports = router;
