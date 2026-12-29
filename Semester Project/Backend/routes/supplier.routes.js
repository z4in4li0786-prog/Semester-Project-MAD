const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const PaymentMaterial = require('../models/PaymentMaterial');
const { protect, adminOnly } = require('../middleware/auth');

// 1. Naya Supplier Add Karein
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.status(201).json(supplier);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 2. Saare Suppliers Dekhein (Summary ke sath)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    
    const suppliersWithSummary = await Promise.all(suppliers.map(async (sup) => {
      const bills = await PaymentMaterial.find({ supplierId: sup._id });
      
      const totalReceived = bills.reduce((acc, b) => acc + (b.totalAmount || 0), 0);
      const totalPaid = bills.reduce((acc, b) => acc + ((b.totalAmount || 0) - (b.remainingAmount || 0)), 0);
      const balance = totalPaid - totalReceived;
      
      let balanceStatus = 'Settled';
      if (balance > 0) balanceStatus = 'Supplier has to pay the company';
      else if (balance < 0) balanceStatus = 'Company has to pay the supplier';

      return {
        ...sup.toObject(),
        total_paid: totalPaid,
        total_received: totalReceived,
        balance,
        balance_status: balanceStatus
      };
    }));

    res.json(suppliersWithSummary);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 3. Naya Material Payment (Bill) Add Karein
router.post('/payments', protect, adminOnly, async (req, res) => {
  try {
    const { supplierId, materialName, totalQuantity, ratePerUnit, note } = req.body;
    const totalAmount = totalQuantity * ratePerUnit;
    
    const payment = await PaymentMaterial.create({
      supplierId, materialName, totalQuantity, ratePerUnit, note,
      totalAmount, remainingAmount: totalAmount
    });
    res.status(201).json(payment);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 4. Saare Payments Dekhein
router.get('/payments', protect, adminOnly, async (req, res) => {
  try {
    const payments = await PaymentMaterial.find().populate('supplierId', 'name').sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

// 5. Kisi Specific Supplier ki Payments Dekhein
router.get('/:id/payments', protect, adminOnly, async (req, res) => {
  try {
    const payments = await PaymentMaterial.find({ supplierId: req.params.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

// 6. Supplier ko Payment Karna (Bill ke against paisa dena)
router.post('/payments/entry', protect, adminOnly, async (req, res) => {
  try {
    const { paymentDetailId, paidAmount, note } = req.body;
    
    if (!paymentDetailId || !paidAmount || paidAmount <= 0) {
      return res.status(400).json({ message: 'Payment detail ID aur amount zaroori hai.' });
    }

    // Bill dhoondein
    const bill = await PaymentMaterial.findById(paymentDetailId);
    if (!bill) {
      return res.status(404).json({ message: 'Bill nahi mila.' });
    }

    // Check karein ke amount remaining se zyada na ho
    if (paidAmount > bill.remainingAmount) {
      return res.status(400).json({ 
        message: `Payment amount remaining (PKR ${bill.remainingAmount}) se zyada nahi ho sakti.` 
      });
    }

    // Payment transaction create karein
    const SupplierPayment = require('../models/SupplierPayment');
    const payment = await SupplierPayment.create({
      paymentDetailId,
      supplierId: bill.supplierId,
      paidAmount: Number(paidAmount),
      note: note || ''
    });

    // Bill ka paidAmount barhayein aur remainingAmount kam karein
    bill.paidAmount = (bill.paidAmount || 0) + Number(paidAmount);
    bill.remainingAmount = bill.totalAmount - bill.paidAmount;

    // Status update karein
    if (bill.remainingAmount <= 0) {
      bill.status = 'Paid';
      bill.remainingAmount = 0;
    } else if (bill.paidAmount > 0) {
      bill.status = 'Partially Paid';
    }

    await bill.save();

    res.status(201).json({ 
      message: 'Payment successfully ho gayi!', 
      payment, 
      bill 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 7. Kisi Bill ki Payment History Dekhein
router.get('/payments/entry/:paymentDetailId', protect, adminOnly, async (req, res) => {
  try {
    const SupplierPayment = require('../models/SupplierPayment');
    const payments = await SupplierPayment.find({ 
      paymentDetailId: req.params.paymentDetailId 
    }).sort({ paidOn: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;