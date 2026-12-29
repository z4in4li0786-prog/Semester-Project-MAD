const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const Payment = require('../models/Payment');
const Document = require('../models/Document');
const Loan = require('../models/Loan');
const LoanRepayment = require('../models/LoanRepayment');
const { protect, adminOnly } = require('../middleware/auth');

// ==========================================
// 1. EMPLOYEE ROUTES (Sab se PEHLE)
// ==========================================

// Attendance Mark Karna - FIXED
router.post('/attendance/mark', protect, async (req, res) => {
  try {
    const { status, latitude, longitude, address } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) {
      return res.status(400).json({ message: 'Employee ID nahi mili.' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const existing = await Attendance.findOne({ employeeId: user.employeeId, date: today });
    if (existing) return res.status(400).json({ message: 'Aaj ki attendance pehle hi mark hai!' });

    const attendance = await Attendance.create({
      employeeId: user.employeeId,
      date: today,
      status,
      location: { latitude, longitude, address }
    });
    res.status(201).json({ message: 'Attendance mark ho gayi!', attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Attendance History (Employee) - FIXED
router.get('/attendance/history', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) return res.json([]);

    const history = await Attendance.find({ employeeId: user.employeeId }).sort({ date: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Payments History (Employee) - FIXED
router.get('/payments/history', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) return res.json([]);

    const payments = await Payment.find({ employeeId: user.employeeId }).sort({ createdAt: -1 });
    console.log("✅ Milne wali Payments:", payments.length);
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Documents List (Employee) - FIXED
router.get('/documents/list', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) {
      return res.status(400).json({ message: 'This account is not linked to an employee.' });
    }
    const docs = await Document.find({ employeeId: user.employeeId }).sort({ createdAt: -1 });
    return res.json(docs);
  } catch (error) {
    console.error('Document list fetch failed:', error);
    return res.status(500).json({ message: 'Documents could not be loaded.' });
  }
});

// Loan Summary (Employee) - FIXED
router.get('/loan/details', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) {
      return res.json({ loans: [], repayments: [], summary: { totalLoan: 0, totalRepaid: 0, remaining: 0 } });
    }

    const loans = await Loan.find({ employeeId: user.employeeId });
    const repayments = await LoanRepayment.find({ employeeId: user.employeeId });
    
    const totalLoan = loans.reduce((acc, curr) => acc + curr.amount, 0);
    const totalRepaid = repayments.reduce((acc, curr) => acc + curr.amount, 0);
    res.json({ loans, repayments, summary: { totalLoan, totalRepaid, remaining: totalLoan - totalRepaid } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// Loan Summary (Employee) - /me/loans
router.get('/me/loans', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.employeeId) {
      return res.json({ loans: [], repayments: [], summary: { totalLoan: 0, totalRepaid: 0, remaining: 0 } });
    }
    const loans = await Loan.find({ employeeId: user.employeeId });
    const repayments = await LoanRepayment.find({ employeeId: user.employeeId });
    const totalLoan = loans.reduce((acc, curr) => acc + curr.amount, 0);
    const totalRepaid = repayments.reduce((acc, curr) => acc + curr.amount, 0);
    res.json({ loans, repayments, summary: { totalLoan, totalRepaid, remaining: totalLoan - totalRepaid } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ==========================================
// 2. ADMIN ROUTES (Iske BAAD)
// ==========================================

// Employee Add Karna
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, cnic, phone, address, jobTitle, employeeCode, joiningDate, basicSalary, username, email, password } = req.body;
    const employee = await Employee.create({
      name, cnic, phone, address, jobTitle, employeeCode, joiningDate, basicSalary
    });
    await User.create({
      username, email, password, role: 'employee', employeeId: employee._id
    });
    res.status(201).json({ message: 'Employee ban gaya!', employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Employees List
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const keyword = req.query.search ? {
      $or: [
        { name: { $regex: req.query.search, $options: 'i' } },
        { jobTitle: { $regex: req.query.search, $options: 'i' } }
      ]
    } : {};
    const employees = await Employee.find({ ...keyword }).sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Kisi bhi employee ki attendance history
router.get('/:id/attendance', protect, adminOnly, async (req, res) => {
  try {
    const history = await Attendance.find({ employeeId: req.params.id }).sort({ date: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Kisi bhi employee ki payments history
router.get('/:id/payments', protect, adminOnly, async (req, res) => {
  try {
    const payments = await Payment.find({ employeeId: req.params.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Kisi bhi employee ke documents
router.get('/:id/documents', protect, adminOnly, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee nahi mila.' });
    }

    const docs = await Document.find({ employeeId: req.params.id }).sort({ createdAt: -1 });
    return res.json(docs);
  } catch (error) {
    console.error('Employee documents fetch failed:', error);
    return res.status(500).json({ message: 'Documents could not be loaded.' });
  }
});

// Admin: Employee update karna
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Employee update ho gaya!', updatedEmployee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Payment Add karna (Multiple deductions/allowances ke sath)
router.post('/:id/payments', protect, adminOnly, async (req, res) => {
  try {
    const { month, baseSalary, deductions, allowances, finalAmount, status } = req.body;

    const totalDeductions = (deductions || []).reduce((acc, d) => acc + (d.amount || 0), 0);
    const totalAllowances = (allowances || []).reduce((acc, a) => acc + (a.amount || 0), 0);
    const calculatedFinal = finalAmount || (baseSalary + totalAllowances - totalDeductions);

    const payment = await Payment.create({
      employeeId: req.params.id,
      month,
      baseSalary,
      deductions: deductions || [],
      allowances: allowances || [],
      totalDeductions,
      totalAllowances,
      finalAmount: calculatedFinal,
      status: status || 'Paid',
      paidDate: new Date()
    });

    res.status(201).json({ message: 'Payment add ho gayi!', payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Document Upload Karna (Employee + Admin) - FIXED
router.post('/:id/documents', protect, async (req, res) => {
  try {
    const { title, fileBase64 } = req.body;

    let targetEmployeeId;
    if (req.params.id === 'me') {
      const user = await User.findById(req.user.id);
      if (!user || !user.employeeId) {
        return res.status(400).json({ message: 'This account is not linked to an employee.' });
      }
      targetEmployeeId = user.employeeId;
    } else {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'You can only upload documents to your own employee account.' });
      }
      targetEmployeeId = req.params.id;
    }

    const employee = await Employee.findById(targetEmployeeId);
    if (!employee) {
      return res.status(404).json({ message: 'Employee nahi mila.' });
    }

    if (typeof fileBase64 !== 'string' || !fileBase64.trim()) {
      return res.status(400).json({ message: 'A document image is required.' });
    }

    const document = await Document.create({
      employeeId: targetEmployeeId,
      title: title || 'Uploaded Document',
      fileUrl: fileBase64,
      fileType: 'image'
    });

    return res.status(201).json({ message: 'Document upload ho gaya!', document });
  } catch (error) {
    console.error('Document upload failed:', error);
    return res.status(500).json({ message: 'Document upload failed. Please try again.' });
  }
});

// Admin: Naya Loan Add Karein
router.post('/:id/loans', protect, adminOnly, async (req, res) => {
  try {
    const { reason, amount } = req.body;
    const loan = await Loan.create({ employeeId: req.params.id, reason, amount });
    res.status(201).json({ message: 'Loan add ho gaya!', loan });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Kisi bhi employee ka loan summary dekhein
router.get('/:id/loans', protect, async (req, res) => {
  try {
    let targetId = req.params.id;
    if (req.params.id === 'me') {
      const user = await User.findById(req.user.id);
      targetId = user?.employeeId;
    }
    const loans = await Loan.find({ employeeId: targetId });
    const repayments = await LoanRepayment.find({ employeeId: targetId });
    const totalLoan = loans.reduce((acc, curr) => acc + curr.amount, 0);
    const totalRepaid = repayments.reduce((acc, curr) => acc + curr.amount, 0);
    res.json({ loans, repayments, summary: { totalLoan, totalRepaid, remaining: totalLoan - totalRepaid } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Loan ki qist (Repayment) add karein
router.post('/:id/repayments', protect, adminOnly, async (req, res) => {
  try {
    const { reason, amount } = req.body;
    const repayment = await LoanRepayment.create({ employeeId: req.params.id, reason, amount });
    res.status(201).json({ message: 'Repayment add ho gayi!', repayment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Single Employee ki Details (Yeh sab se aakhir mein hoga)
router.get('/:id', protect, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee nahi mila' });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;