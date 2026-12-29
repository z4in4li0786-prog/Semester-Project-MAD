require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Base64 images ke liye limit barha di hai

// ==========================================
// Routes Import (Purane + Naye)
// ==========================================
const authRoutes = require('./routes/auth.routes');
const employeeRoutes = require('./routes/employee.routes');
const demandRoutes = require('./routes/demand.routes');
const supplierRoutes = require('./routes/supplier.routes');
const loanRoutes = require('./routes/loan.routes');
const projectRoutes = require('./routes/project.routes'); // <-- Naya Project Route Import

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connect ho gaya!'))
  .catch((err) => console.log('❌ MongoDB error:', err.message));

// ==========================================
// Routes Use
// ==========================================
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/demands', demandRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/projects', projectRoutes); // <-- Naya Project Route Use

app.get('/', (req, res) => {
  res.json({ status: 'success', message: 'EMCapk backend chal raha hai!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server port ${PORT} par chal raha hai`);
});