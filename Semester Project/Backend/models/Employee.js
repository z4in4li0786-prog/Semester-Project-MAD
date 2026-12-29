const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  employeeCode: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  cnic: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String },
  jobTitle: { type: String, required: true },
  joiningDate: { type: Date, required: true },
  basicSalary: { type: Number, required: true },
  profileImage: { type: String }, // Image ka URL
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);