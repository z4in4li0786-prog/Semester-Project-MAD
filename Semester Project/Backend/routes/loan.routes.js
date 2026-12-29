const express = require('express');
const router = express.Router();
const Loan = require('../models/Loan');
const LoanRepayment = require('../models/LoanRepayment');
const { protect, adminOnly } = require('../middleware/auth');

// 1. Naya Loan Add Karein (Admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const loan = await Loan.create(req.body);
    res.status(201).json(loan);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 2. Loan aur Repayment ki Summary Dekhein (employeeId ka name bhi aayega)
router.get('/', protect, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { employeeId: req.user.id };
    const loans = await Loan.find(filter).populate('employeeId', 'name');
    const repayments = await LoanRepayment.find(filter);
    
    const totalLoan = loans.reduce((acc, curr) => acc + curr.amount, 0);
    const totalRepaid = repayments.reduce((acc, curr) => acc + curr.amount, 0);

    res.json({ 
      loans, 
      repayments, 
      summary: { totalLoan, totalRepaid, remaining: totalLoan - totalRepaid } 
    });
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 3. Qist (Repayment) Add Karein (Admin)
router.post('/repayments', protect, adminOnly, async (req, res) => {
  try {
    const repayment = await LoanRepayment.create(req.body);
    res.status(201).json(repayment);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;