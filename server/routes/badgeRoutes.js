const express = require('express');
const router = express.Router();
const { authRequired } = require('../middleware/authMiddleware');
const { getAllBadges, getUserBadges, getBadgeProgress } = require('../controllers/badgeController');

// Obtenir tous les badges avec le statut de l'utilisateur
router.get('/', authRequired, getAllBadges);

// Obtenir les badges gagnés par l'utilisateur
router.get('/earned', authRequired, getUserBadges);

// Obtenir le progrès des badges
router.get('/progress', authRequired, getBadgeProgress);

module.exports = router;
