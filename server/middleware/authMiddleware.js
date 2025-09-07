require('dotenv').config({ path: '../.env' });
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db_mysql');

const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

async function authRequired(req, res, next) {
  try {
    const auth = req.headers.authorization || '';
    const [, token] = auth.split(' ');

    if (!token) {
      console.log('Auth Error: No token provided');
      return res.status(401).json({ error: 'Unauthorized: Token manquant' });
    }

    const payload = jwt.verify(token, JWT_SECRET);
    
    // Vérifier si l'utilisateur existe toujours en base MySQL
    const [users] = await pool.query('SELECT id, name, email, role, avatar_url, xp, level FROM users WHERE id = ? AND is_active = 1', [payload.sub]);
    if (users.length === 0) {
      console.log('Auth Error: User not found for token payload', payload.sub);
      return res.status(401).json({ error: 'Unauthorized: Utilisateur non trouvé' });
    }

    req.user = users[0]; // Attacher l'objet utilisateur complet à la requête
    next();
  } catch (e) {
    console.error('Auth Error:', e.message);
    if (e.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Unauthorized: Token expiré' });
    }
    if (e.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Unauthorized: Token invalide' });
    }
    return res.status(401).json({ error: 'Unauthorized: ' + e.message });
  }
}

module.exports = {
  authRequired
};
