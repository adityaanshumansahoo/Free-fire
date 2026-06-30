const Payment = require('../models/Payment');
const Tournament = require('../models/Tournament');
const Notification = require('../models/Notification');

// GET /api/payments (admin: all, user: own)
exports.getPayments = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
    const payments = await Payment.find(filter).sort({ createdAt: -1 });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payments', error: err.message });
  }
};

// POST /api/payments (join tournament - user submits payment proof)
exports.createPayment = async (req, res) => {
  try {
    const { tournamentId } = req.body;
    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) return res.status(404).json({ message: 'Tournament not found' });

    const payment = await Payment.create({
      ...req.body,
      userId: req.user._id,
      tournamentTitle: tournament.title,
      fee: tournament.entryFee,
    });

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit payment', error: err.message });
  }
};

// PATCH /api/payments/:id/approve (admin only)
exports.approvePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: 'Approved' },
      { new: true }
    );
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    await Notification.create({
      userId: String(payment.userId),
      title: 'Payment Approved! 🎉',
      message: `Your squad "${payment.squadName}" is successfully registered for "${payment.tournamentTitle}". Room details will appear on your dashboard!`,
      type: 'payment_approved',
    });

    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: 'Failed to approve payment', error: err.message });
  }
};

// PATCH /api/payments/:id/reject (admin only)
exports.rejectPayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: 'Rejected' },
      { new: true }
    );
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    await Notification.create({
      userId: String(payment.userId),
      title: 'Payment Rejected ❌',
      message: `Your registration payment for "${payment.tournamentTitle}" was rejected. Please verify your UTR and try again.`,
      type: 'payment_rejected',
    });

    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: 'Failed to reject payment', error: err.message });
  }
};
