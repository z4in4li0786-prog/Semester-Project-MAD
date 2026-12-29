const express = require('express');
const router = express.Router();
const { Project, Head, Bill } = require('../models/Project');
const { protect, adminOnly } = require('../middleware/auth');

// 1. Naya Project Add Karein
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const project = await Project.create({ name: req.body.name });
    res.status(201).json(project);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 2. Saare Projects Dekhein
router.get('/', protect, async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 3. Project ke andar Naya Head Add Karein
router.post('/:projectId/heads', protect, adminOnly, async (req, res) => {
  try {
    const head = await Head.create({
      projectId: req.params.projectId,
      name: req.body.name,
      type: req.body.type
    });
    res.status(201).json(head);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 4. Project ke saare Heads Dekhein (Total ke sath)
router.get('/:projectId/heads', protect, async (req, res) => {
  try {
    const heads = await Head.find({ projectId: req.params.projectId });
    
    const headsWithTotal = await Promise.all(heads.map(async (head) => {
      const bills = await Bill.find({ headId: head._id });
      const totalAmount = bills.reduce((acc, b) => acc + (b.amount || 0), 0);
      return { ...head.toObject(), totalAmount };
    }));
    
    res.json(headsWithTotal);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 5. Naya Bill Add Karein
router.post('/heads/:headId/bills', protect, adminOnly, async (req, res) => {
  try {
    const bill = await Bill.create({
      headId: req.params.headId,
      voucherNo: req.body.voucherNo,
      amount: req.body.amount,
      description: req.body.description,
      approvedBy: req.body.approvedBy,
      billImage: req.body.billImage
    });
    res.status(201).json(bill);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 6. Head ke saare Bills Dekhein
router.get('/heads/:headId/bills', protect, async (req, res) => {
  try {
    const bills = await Bill.find({ headId: req.params.headId }).sort({ date: -1 });
    res.json(bills);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;