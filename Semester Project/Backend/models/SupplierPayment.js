const mongoose = require('mongoose');

const supplierPaymentSchema = new mongoose.Schema({
  paymentDetailId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'PaymentMaterial', 
    required: true 
  },
  supplierId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Supplier', 
    required: true 
  },
  paidAmount: { type: Number, required: true },
  note: { type: String },
  paidOn: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('SupplierPayment', supplierPaymentSchema);