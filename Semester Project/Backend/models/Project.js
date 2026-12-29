const mongoose = require('mongoose');

// Head (Expense Category)
const headSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['daily_expense', 'supplier', 'finance'], default: 'daily_expense' }
}, { timestamps: true });

// Bill (Voucher/Receipt)
const billSchema = new mongoose.Schema({
  headId: { type: mongoose.Schema.Types.ObjectId, ref: 'Head', required: true },
  voucherNo: { type: String, required: true },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  description: { type: String },
  approvedBy: { type: String },
  billImage: { type: String } // Base64 image
}, { timestamps: true });

// Project
const projectSchema = new mongoose.Schema({
  name: { type: String, required: true }
}, { timestamps: true });

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  Head: mongoose.model('Head', headSchema),
  Bill: mongoose.model('Bill', billSchema)
};