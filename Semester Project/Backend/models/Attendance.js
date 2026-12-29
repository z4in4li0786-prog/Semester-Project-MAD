const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['present', 'absent', 'leave'], required: true },
  location: {
    latitude: Number,
    longitude: Number,
    address: String // Jaise "Lahore, Pakistan"
  }
}, { timestamps: true });

// Ek employee ek din mein sirf ek baar attendance mark kar sakta hai
attendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);