const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  title: { type: String, required: true }, // e.g., "CNIC front"
  fileUrl: { type: String, required: true },
  fileType: { type: String } // image/pdf
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);