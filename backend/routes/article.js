const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticle);
router.post('/', verifyToken, checkRole('doctor', 'admin'), articleController.createArticle);
router.patch('/:id', verifyToken, checkRole('doctor', 'admin'), articleController.updateArticle);
router.delete('/:id', verifyToken, checkRole('doctor', 'admin'), articleController.deleteArticle);

module.exports = router;
