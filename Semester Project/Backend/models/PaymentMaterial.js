const mongoose = require('mongoose');

const paymentMaterialSchema = new mongoose.Schema({
  supplierId: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  materialName: { type: String, required: true },
  totalQuantity: { type: Number, required: true },
  ratePerUnit: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  remainingAmount: { type: Number, required: true },
  note: { type: String },
  status: { type: String, enum: ['Unpaid', 'Partially Paid', 'Paid'], default: 'Unpaid' }
}, { timestamps: true });

module.exports = mongoose.model('PaymentMaterial', paymentMaterialSchema);