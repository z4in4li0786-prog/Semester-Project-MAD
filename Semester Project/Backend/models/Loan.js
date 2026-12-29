const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  issueDate: { type: Date, default: Date.now },
  reason: { type: String, required: true },
  amount: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Loan', loanSchema);