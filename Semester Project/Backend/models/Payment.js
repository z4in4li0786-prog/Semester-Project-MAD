const mongoose = require('mongoose');

const deductionSchema = new mongoose.Schema({
  reason: { type: String, required: true },
  amount: { type: Number, required: true }
});

const allowanceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  amount: { type: Number, required: true }
});

const paymentSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  month: { type: String, required: true },
  baseSalary: { type: Number, required: true },
  deductions: [deductionSchema],
  allowances: [allowanceSchema],
  totalDeductions: { type: Number, default: 0 },
  totalAllowances: { type: Number, default: 0 },
  finalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
  paidDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);