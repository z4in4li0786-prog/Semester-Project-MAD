const express = require('express');
const router = express.Router();
const Demand = require('../models/Demand');
const { protect, adminOnly } = require('../middleware/auth');

// 1. Naya Demand Create Karein
router.post('/', protect, async (req, res) => {
  try {
    const demand = await Demand.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(demand);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 2. Saare Demands Dekhein (createdBy ka username bhi aayega)
router.get('/', protect, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { createdBy: req.user.id };
    const demands = await Demand.find(filter)
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 });
    res.json(demands);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 3. Status Update Karein (Approve/Reject/Recommend)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, reason } = req.body;
    const updateData = { status };
    if (reason) updateData.reason = reason;

    if (status === 'recommended') updateData.recommendedAt = Date.now();
    if (status === 'approved') updateData.approvedAt = Date.now();
    if (status === 'rejected') updateData.rejectedAt = Date.now();
    if (status === 'payment_released') updateData.paymentReleasedAt = Date.now();

    const demand = await Demand.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(demand);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;