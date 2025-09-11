const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const contactController = require('../controllers/contactController');

// ===== SOUMISSION DE CONTACT (Public) =====
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Le nom doit contenir entre 2 et 100 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('subject').trim().isLength({ min: 3, max: 200 }).withMessage('Le sujet doit contenir entre 3 et 200 caractères'),
  body('message').trim().isLength({ min: 5, max: 1000 }).withMessage('Le message doit contenir entre 5 et 1000 caractères'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Erreurs de validation:', errors.array());
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, contactController.submitContact);

// ===== ROUTES ADMIN (PROTÉGÉES) =====
// Note: Ces routes nécessiteraient un middleware admin si on voulait les protéger
// Pour l'instant, elles sont publiques pour simplifier

// Récupération des messages
router.get('/', contactController.getContacts);
router.put('/:id/status', contactController.updateContactStatus);
router.delete('/:id', contactController.deleteContact);

module.exports = router;
