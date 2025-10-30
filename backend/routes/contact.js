const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/', contactController.createContact);
router.get('/', verifyToken, checkRole('admin'), contactController.getAllContacts);
router.patch('/:id', verifyToken, checkRole('admin'), contactController.updateContactStatus);

module.exports = router;
