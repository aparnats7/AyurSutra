const express = require('express');
const router = express.Router();
const billingController = require('../controllers/billingController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/all', verifyToken, checkRole('admin', 'doctor'), billingController.getAllBills);
router.get('/patient', verifyToken, checkRole('patient'), billingController.getPatientBills);
router.post('/', verifyToken, checkRole('admin', 'doctor'), billingController.createBill);
router.patch('/:id', verifyToken, checkRole('admin', 'doctor'), billingController.updateBillStatus);

module.exports = router;
