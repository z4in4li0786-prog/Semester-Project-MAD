const mongoose = require('mongoose');

const demandSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  quotationAmount: { type: Number, default: 0 },
  department: { type: String },
  status: { 
    type: String, 
    enum: ['generated', 'recommended', 'approved', 'rejected', 'payment_released'], 
    default: 'generated' 
  },
  reason: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Demand', demandSchema);