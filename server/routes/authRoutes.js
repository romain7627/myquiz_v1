const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authRequired } = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');
const multer = require('multer');
const path = require('path');

// Configuration multer pour l'upload d'avatars
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/avatars/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Seuls les fichiers JPEG, PNG, GIF et WebP sont autorisés'));
    }
  }
});

// ===== INSCRIPTION =====
router.post('/register', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, authController.register);

// ===== CONNEXION =====
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('password').notEmpty().withMessage('Mot de passe requis'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, authController.login);

// ===== VÉRIFICATION DU TOKEN =====
router.get('/verify', authRequired, authController.verifyToken);

// ===== MISE À JOUR DU PROFIL =====
router.put('/profile', authRequired, [
  body('name').optional().trim().isLength({ min: 2, max: 50 }).withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Email invalide')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, authController.updateProfile);

// ===== CHANGEMENT DE MOT DE PASSE =====
router.put('/change-password', authRequired, [
  body('currentPassword').notEmpty().withMessage('Mot de passe actuel requis'),
  body('newPassword').isLength({ min: 6 }).withMessage('Le nouveau mot de passe doit contenir au moins 6 caractères')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}, authController.changePassword);

// ===== UPLOAD D'AVATAR =====
router.post('/upload-avatar', authRequired, upload.single('avatar'), authController.uploadAvatar);

// ===== SUPPRESSION DE COMPTE =====
router.delete('/account', authRequired, authController.deleteAccount);

module.exports = router;
