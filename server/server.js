// server/server.js (MySQL uniquement)
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const http = require('http');
const { Server } = require('socket.io');
// Connexion MySQL pour l'application principale
const { pool } = require('./config/db_mysql');
// Connexion MongoDB pour les contacts
const { connectMongoDB } = require('./config/db_mongo');
const { authRequired } = require('./middleware/authMiddleware');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.ORIGIN || 'http://localhost:5173';
const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

// Fonction pour créer un token JWT
function makeToken(user) {
  return jwt.sign(
    { 
      sub: user.id, 
      name: user.name, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: { origin: ORIGIN, credentials: true },
  path: '/ws',
});

// Sécurité
app.use(helmet());
app.use(cors({ origin: ORIGIN, credentials: true }));
app.use(express.json({ limit: '10mb' }));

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

// Servir les fichiers statiques avec CORS
app.use('/uploads', (req, res, next) => {
  // Ajouter les en-têtes CORS pour les fichiers statiques
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
}, express.static('uploads'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limite chaque IP à 100 requêtes par windowMs
  message: 'Trop de requêtes depuis cette IP, réessayez plus tard.'
});
app.use('/api/', limiter);

// Rate limiting plus strict pour l'auth (sauf social) - DÉSACTIVÉ POUR LES TESTS
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limite augmentée pour les tests
  message: 'Trop de tentatives de connexion, réessayez dans 15 minutes.'
});
// app.use('/api/auth/login', authLimiter); // DÉSACTIVÉ
// app.use('/api/auth/register', authLimiter); // DÉSACTIVÉ

// Rate limiting plus permissif pour l'auth sociale
const socialAuthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limite à 20 tentatives d'auth sociale par IP
  message: 'Trop de tentatives d\'authentification sociale, réessayez dans 15 minutes.'
});
app.use('/api/auth/social', socialAuthLimiter);

function makeToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

// ===== JWT middleware =====
// Le middleware authRequired est maintenant importé depuis ./middleware/authMiddleware.js

// Fonction requireAdmin supprimée

async function ensureSchema() {
  const createUsers = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('user','admin') NOT NULL DEFAULT 'user',
      avatar_url VARCHAR(512) NULL,
      xp INT NOT NULL DEFAULT 0,
      level INT NOT NULL DEFAULT 1,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createUsers);
  // Assure new columns exist (MySQL 8+ syntax)
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(512) NULL");
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS xp INT NOT NULL DEFAULT 0");
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS level INT NOT NULL DEFAULT 1");
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS social_id VARCHAR(100) NULL");
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS provider ENUM('local', 'google', 'facebook') NOT NULL DEFAULT 'local'");
  await pool.query("ALTER TABLE users MODIFY COLUMN password_hash VARCHAR(255) NULL");
  const createQuizzes = `
    CREATE TABLE IF NOT EXISTS quizzes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      difficulty ENUM('debutant','intermediaire','expert') NOT NULL DEFAULT 'debutant',
      category VARCHAR(100) NULL,
      is_published TINYINT(1) NOT NULL DEFAULT 1,
      created_by INT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createQuizzes);
  await pool.query("ALTER TABLE quizzes ADD COLUMN IF NOT EXISTS difficulty ENUM('debutant','intermediaire','expert') NOT NULL DEFAULT 'debutant'");
  await pool.query("ALTER TABLE quizzes ADD COLUMN IF NOT EXISTS category VARCHAR(100) NULL");
  const createQuestions = `
    CREATE TABLE IF NOT EXISTS questions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      quiz_id INT NOT NULL,
      text VARCHAR(500) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createQuestions);
  const createOptions = `
    CREATE TABLE IF NOT EXISTS options (
      id INT AUTO_INCREMENT PRIMARY KEY,
      question_id INT NOT NULL,
      text VARCHAR(255) NOT NULL,
      is_correct TINYINT(1) NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createOptions);
  const createResults = `
    CREATE TABLE IF NOT EXISTS results (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      quiz_id INT NOT NULL,
      score INT NOT NULL,
      total INT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createResults);
  const createMessages = `
    CREATE TABLE IF NOT EXISTS messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      room_id VARCHAR(100) NOT NULL,
      user_id INT NOT NULL,
      text TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createMessages);
  
  // Table des amis
  const createFriends = `
    CREATE TABLE IF NOT EXISTS friends (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      friend_id INT NOT NULL,
      status ENUM('pending','accepted','blocked') NOT NULL DEFAULT 'pending',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_friendship (user_id, friend_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await pool.query(createFriends);
  
  // Table de contact supprimée - maintenant utilisée avec MongoDB
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: 'DB not reachable' });
  }
});

// ===== Chat automatique =====
app.post('/api/chat/ask', authRequired, async (req, res) => {
  try {
    const { question } = req.body || {};
    if (!question) return res.status(400).json({ error: 'Question requise' });
    
    const q = String(question).toLowerCase();
    let response = '';
    
    // Réponses prédéfinies pour les questions de quiz
    if (q.includes('javascript') || q.includes('js')) {
      response = 'JavaScript est un langage de programmation côté client et serveur. Il permet de créer des sites web interactifs et des applications.';
    } else if (q.includes('react')) {
      response = 'React est une bibliothèque JavaScript pour créer des interfaces utilisateur. Elle utilise des composants réutilisables et un DOM virtuel.';
    } else if (q.includes('node') || q.includes('nodejs')) {
      response = 'Node.js permet d\'exécuter JavaScript côté serveur. Il utilise le moteur V8 de Chrome et est idéal pour les APIs et applications temps réel.';
    } else if (q.includes('sql') || q.includes('base de données')) {
      response = 'SQL (Structured Query Language) est utilisé pour gérer les bases de données relationnelles. Il permet de créer, lire, modifier et supprimer des données.';
    } else if (q.includes('typescript') || q.includes('ts')) {
      response = 'TypeScript est une extension de JavaScript qui ajoute le typage statique. Il aide à détecter les erreurs avant l\'exécution.';
    } else if (q.includes('html')) {
      response = 'HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web. Il structure le contenu avec des éléments et attributs.';
    } else if (q.includes('css')) {
      response = 'CSS (Cascading Style Sheets) contrôle l\'apparence des pages web. Il permet de styliser les éléments HTML avec couleurs, polices, layouts, etc.';
    } else if (q.includes('api') || q.includes('rest')) {
      response = 'Une API REST permet la communication entre applications via HTTP. Elle utilise des méthodes comme GET, POST, PUT, DELETE pour manipuler les ressources.';
    } else if (q.includes('git') || q.includes('version')) {
      response = 'Git est un système de contrôle de version distribué. Il permet de suivre les modifications du code et de collaborer sur des projets.';
    } else if (q.includes('bonjour') || q.includes('salut') || q.includes('hello')) {
      response = 'Bonjour ! Je suis votre assistant pour les questions de programmation. Posez-moi des questions sur JavaScript, React, Node.js, SQL, etc.';
    } else if (q.includes('aide') || q.includes('help')) {
      response = 'Je peux vous aider avec : JavaScript, React, Node.js, TypeScript, SQL, HTML, CSS, APIs, Git, et bien d\'autres sujets de programmation !';
    } else {
      response = 'Je suis spécialisé dans les questions de programmation. Essayez de me demander quelque chose sur JavaScript, React, Node.js, SQL, ou d\'autres technologies web !';
    }
    
    res.json({ response });
  } catch (e) {
    console.error('POST /api/chat/ask error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ===== Routes de contact (MongoDB) =====
app.use('/api/contact', require('./routes/contactRoutes'));

// Routes admin supprimées

// ===== Objectifs =====
app.get('/api/objectives', authRequired, async (req, res) => {
  try {
    const [stats] = await pool.query(`
      SELECT 
        COUNT(*) as total_quizzes,
        SUM(score) as total_score,
        SUM(total) as total_questions,
        AVG(score * 100.0 / total) as average_score
      FROM results WHERE user_id = ?
    `, [req.user.id]);
    
    const [userData] = await pool.query('SELECT xp, level FROM users WHERE id = ?', [req.user.id]);
    const user = userData[0] || { xp: 0, level: 1 };
    
    const objectives = [
      {
        id: 'first-quiz',
        title: 'Premier quiz',
        description: 'Complétez votre premier quiz',
        progress: stats[0]?.total_quizzes > 0 ? 100 : 0,
        completed: stats[0]?.total_quizzes > 0,
        reward: '10 XP'
      },
      {
        id: 'level-5',
        title: 'Niveau 5',
        description: 'Atteignez le niveau 5',
        progress: Math.min((user.level / 5) * 100, 100),
        completed: user.level >= 5,
        reward: 'Badge Niveau 5'
      },
      {
        id: 'level-10',
        title: 'Niveau 10',
        description: 'Atteignez le niveau 10',
        progress: Math.min((user.level / 10) * 100, 100),
        completed: user.level >= 10,
        reward: 'Badge Niveau 10'
      },
      {
        id: '10-quizzes',
        title: '10 Quizzes',
        description: 'Complétez 10 quizzes',
        progress: Math.min((stats[0]?.total_quizzes || 0) * 10, 100),
        completed: (stats[0]?.total_quizzes || 0) >= 10,
        reward: '50 XP'
      },
      {
        id: 'accuracy-80',
        title: 'Précision 80%',
        description: 'Maintenez une moyenne de 80%',
        progress: Math.min((stats[0]?.average_score || 0) * 1.25, 100),
        completed: (stats[0]?.average_score || 0) >= 80,
        reward: 'Badge Précision'
      },
      {
        id: 'javascript-master',
        title: 'Maître JavaScript',
        description: 'Complétez 5 quizzes JavaScript',
        progress: 0, // À calculer selon les catégories
        completed: false,
        reward: 'Badge JavaScript'
      }
    ];
    
    res.json({ objectives, stats: stats[0], user });
  } catch (e) {
    console.error('GET /api/objectives error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});
// ====== QUIZZES (MySQL) ======
app.get('/api/quizzes', async (req, res) => {
  try {
    const { q, difficulty, category } = req.query || {};
    const clauses = ['is_published = 1'];
    const params = [];
    if (q) { clauses.push('(title LIKE ? OR description LIKE ?)'); params.push(`%${q}%`, `%${q}%`); }
    if (difficulty) { clauses.push('difficulty = ?'); params.push(String(difficulty)); }
    if (category) { clauses.push('category = ?'); params.push(String(category)); }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const [rows] = await pool.query(
      `SELECT id, title, description, difficulty, category FROM quizzes ${where} ORDER BY id DESC`,
      params
    );
    const quizzes = Array.isArray(rows)
      ? rows.map((r) => ({ id: String(r.id), title: r.title, description: r.description, difficulty: r.difficulty, category: r.category || null }))
      : [];
    res.json({ quizzes });
  } catch (e) {
    console.error('GET /api/quizzes error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/quizzes/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });

    const [[quizRows], [questionRows], [optionRows]] = await Promise.all([
      pool.query('SELECT id, title, description, difficulty, category FROM quizzes WHERE id = ? AND is_published = 1 LIMIT 1', [id]),
      pool.query('SELECT id, text FROM questions WHERE quiz_id = ? ORDER BY id', [id]),
      pool.query(
        'SELECT id, question_id, text, is_correct FROM options WHERE question_id IN (SELECT id FROM questions WHERE quiz_id = ?) ORDER BY id',
        [id]
      ),
    ]);

    const quizRow = Array.isArray(quizRows) ? quizRows[0] : undefined;
    if (!quizRow) return res.status(404).json({ error: 'Quiz not found' });

    const questions = (Array.isArray(questionRows) ? questionRows : []).map((q) => ({
      id: String(q.id),
      text: q.text,
      options: [],
    }));
    const questionIdToIndex = new Map(questions.map((q, idx) => [Number(q.id), idx]));

    if (Array.isArray(optionRows)) {
      for (const opt of optionRows) {
        const idx = questionIdToIndex.get(Number(opt.question_id));
        if (idx !== undefined) {
          questions[idx].options.push({
            id: String(opt.id),
            text: opt.text,
            isCorrect: Boolean(opt.is_correct),
          });
        }
      }
    }

    const quiz = {
      id: String(quizRow.id),
      title: quizRow.title,
      description: quizRow.description,
      difficulty: quizRow.difficulty,
      category: quizRow.category || null,
      questions,
    };
    res.json({ quiz });
  } catch (e) {
    console.error('GET /api/quizzes/:id error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== RESULTS ======
app.post('/api/results', authRequired, async (req, res) => {
  try {
    const { quizId, score, total } = req.body || {};
    const qid = Number(quizId);
    if (!Number.isFinite(qid) || !Number.isFinite(Number(score)) || !Number.isFinite(Number(total))) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    const [r] = await pool.query(
      'INSERT INTO results (user_id, quiz_id, score, total) VALUES (?, ?, ?, ?)',
      [req.user.id, qid, Number(score), Number(total)]
    );
    // XP & Level: simple règle (debutant=10xp, intermediaire=20xp, expert=30xp)
    const [[qd]] = await pool.query('SELECT difficulty FROM quizzes WHERE id = ? LIMIT 1', [qid]);
    const diff = qd?.difficulty || 'debutant';
    const addXp = diff === 'expert' ? 30 : diff === 'intermediaire' ? 20 : 10;
    const gain = Math.max(0, Math.round((Number(score) / Number(total)) * addXp));
    await pool.query('UPDATE users SET xp = xp + ? WHERE id = ?', [gain, req.user.id]);
    // Simple level-up: chaque 100 xp => +1 level
    await pool.query('UPDATE users SET level = FLOOR(xp / 100) + 1 WHERE id = ?', [req.user.id]);
    res.status(201).json({ id: String(r.insertId) });
  } catch (e) {
    console.error('POST /api/results error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== BADGES ======
app.get('/api/me/badges', authRequired, async (req, res) => {
  try {
    const [[stats]] = await Promise.all([
      pool.query('SELECT COUNT(*) AS n, SUM(score) AS s, SUM(total) AS t FROM results WHERE user_id = ?', [req.user.id])
    ]);
    const count = Number(stats?.n || 0);
    const sumScore = Number(stats?.s || 0);
    const sumTotal = Number(stats?.t || 0);
    const avg = sumTotal > 0 ? (sumScore / sumTotal) : 0;

    const badges = [];
    if (count >= 1) badges.push({ id: 'first-quiz', label: 'Premier quiz', icon: '🎉' });
    if (count >= 10) badges.push({ id: 'ten-quizzes', label: '10 quizzes joués', icon: '🏅' });
    if (avg >= 0.9 && sumTotal >= 10) badges.push({ id: 'accuracy-90', label: 'Précision 90%', icon: '🎯' });
    // Level badges from user table
    const [urows] = await pool.query('SELECT level FROM users WHERE id = ? LIMIT 1', [req.user.id]);
    const level = Array.isArray(urows) && urows[0] ? Number(urows[0].level) : 1;
    if (level >= 5) badges.push({ id: 'level-5', label: 'Niveau 5', icon: '🚀' });
    if (level >= 10) badges.push({ id: 'level-10', label: 'Niveau 10', icon: '👑' });

    res.json({ badges });
  } catch (e) {
    console.error('GET /api/me/badges error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/me/results', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.id, r.quiz_id, r.score, r.total, r.created_at, q.title, q.category
       FROM results r LEFT JOIN quizzes q ON q.id = r.quiz_id
       WHERE r.user_id = ? ORDER BY r.created_at DESC`,
      [req.user.id]
    );
    const results = Array.isArray(rows) ? rows.map(r => ({
      id: String(r.id),
      quizId: String(r.quiz_id),
      score: r.score,
      total: r.total,
      date: new Date(r.created_at).toISOString(),
      quizTitle: r.title || '',
      category: r.category || null
    })) : [];
    res.json({ results });
  } catch (e) {
    console.error('GET /api/me/results error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== ACCOUNT ======
app.get('/api/me', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, email, role, avatar_url, xp, level FROM users WHERE id = ? LIMIT 1', [req.user.id]);
    const row = Array.isArray(rows) ? rows[0] : undefined;
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json({ user: { id: row.id, name: row.name, email: row.email, role: row.role, avatar_url: row.avatar_url || null, xp: row.xp, level: row.level } });
  } catch (e) {
    console.error('GET /api/me error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/me', authRequired, async (req, res) => {
  try {
    const { name, email, avatar_url } = req.body || {};
    if (!name && !email && !avatar_url) return res.status(400).json({ error: 'Nothing to update' });
    if (email) {
      const emailNorm = String(email).toLowerCase();
      const [dup] = await pool.query('SELECT id FROM users WHERE email = ? AND id != ? LIMIT 1', [emailNorm, req.user.id]);
      if (Array.isArray(dup) && dup.length > 0) return res.status(409).json({ error: 'Email déjà utilisé' });
      await pool.query('UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), avatar_url = COALESCE(?, avatar_url) WHERE id = ?', [name || null, emailNorm, avatar_url || null, req.user.id]);
    } else if (name) {
      await pool.query('UPDATE users SET name = ?, avatar_url = COALESCE(?, avatar_url) WHERE id = ?', [name, avatar_url || null, req.user.id]);
    } else if (avatar_url) {
      await pool.query('UPDATE users SET avatar_url = ? WHERE id = ?', [avatar_url, req.user.id]);
    }
    res.json({ ok: true });
  } catch (e) {
    console.error('PUT /api/me error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/me/password', authRequired, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return res.status(400).json({ error: 'Invalid password' });
    }
    const [rows] = await pool.query('SELECT password_hash FROM users WHERE id = ? LIMIT 1', [req.user.id]);
    const row = Array.isArray(rows) ? rows[0] : undefined;
    if (!row) return res.status(404).json({ error: 'Not found' });
    const ok = await bcrypt.compare(String(currentPassword), row.password_hash);
    if (!ok) return res.status(401).json({ error: 'Bad current password' });
    const hash = await bcrypt.hash(String(newPassword), 10);
    await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, req.user.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error('PUT /api/me/password error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/me', authRequired, async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.user.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error('DELETE /api/me error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== FRIENDS SYSTEM ======
app.get('/api/friends', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT f.id, f.status, f.created_at, u.id as friend_id, u.name, u.email, u.avatar_url, u.xp, u.level
      FROM friends f
      JOIN users u ON u.id = f.friend_id
      WHERE f.user_id = ? AND f.status = 'accepted'
      ORDER BY f.created_at DESC
    `, [req.user.id]);
    
    const friends = Array.isArray(rows) ? rows.map(r => ({
      id: String(r.id),
      friendId: String(r.friend_id),
      name: r.name,
      email: r.email,
      avatarUrl: r.avatar_url,
      xp: r.xp,
      level: r.level,
      date: new Date(r.created_at).toISOString()
    })) : [];
    
    res.json({ friends });
  } catch (e) {
    console.error('GET /api/friends error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/friends/pending', authRequired, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT f.id, f.status, f.created_at, u.id as friend_id, u.name, u.email, u.avatar_url
      FROM friends f
      JOIN users u ON u.id = f.friend_id
      WHERE f.user_id = ? AND f.status = 'pending'
      ORDER BY f.created_at DESC
    `, [req.user.id]);
    
    const pending = Array.isArray(rows) ? rows.map(r => ({
      id: String(r.id),
      friendId: String(r.friend_id),
      name: r.name,
      email: r.email,
      avatarUrl: r.avatar_url,
      date: new Date(r.created_at).toISOString()
    })) : [];
    
    res.json({ pending });
  } catch (e) {
    console.error('GET /api/friends/pending error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/friends/add', authRequired, async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ error: 'Email requis' });
    
    // Trouver l'utilisateur par email
    const [users] = await pool.query('SELECT id, name FROM users WHERE email = ? AND id != ?', [email.toLowerCase(), req.user.id]);
    if (!Array.isArray(users) || users.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    
    const friend = users[0];
    
    // Vérifier si déjà ami
    const [existing] = await pool.query('SELECT id, status FROM friends WHERE user_id = ? AND friend_id = ?', [req.user.id, friend.id]);
    if (Array.isArray(existing) && existing.length > 0) {
      return res.status(409).json({ error: 'Déjà en relation avec cet utilisateur' });
    }
    
    // Créer la demande d'ami
    await pool.query('INSERT INTO friends (user_id, friend_id, status) VALUES (?, ?, ?)', [req.user.id, friend.id, 'pending']);
    
    res.status(201).json({ message: 'Demande d\'ami envoyée' });
  } catch (e) {
    console.error('POST /api/friends/add error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/friends/:id/accept', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    
    // Accepter la demande
    await pool.query('UPDATE friends SET status = ? WHERE id = ? AND user_id = ?', ['accepted', id, req.user.id]);
    
    res.json({ ok: true });
  } catch (e) {
    console.error('PUT /api/friends/:id/accept error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/users/search', authRequired, async (req, res) => {
  try {
    const { q } = req.query || {};
    if (!q || String(q).length < 2) return res.json({ users: [] });
    
    const [rows] = await pool.query(`
      SELECT u.id, u.name, u.email, u.avatar_url, u.xp, u.level
      FROM users u
      WHERE (u.name LIKE ? OR u.email LIKE ?) AND u.id != ?
      LIMIT 10
    `, [`%${q}%`, `%${q}%`, req.user.id]);
    
    const users = Array.isArray(rows) ? rows.map(r => ({
      id: String(r.id),
      name: r.name,
      email: r.email,
      avatarUrl: r.avatar_url,
      xp: r.xp,
      level: r.level
    })) : [];
    
    res.json({ users });
  } catch (e) {
    console.error('GET /api/users/search error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== QUIZZES CRUD ======
app.post('/api/quizzes', authRequired, async (req, res) => {
  try {
    const { title, description, is_published } = req.body || {};
    if (!title || typeof title !== 'string') return res.status(400).json({ error: 'Invalid title' });
    const isPub = typeof is_published === 'boolean' ? (is_published ? 1 : 0) : 1;
    const [result] = await pool.query(
      'INSERT INTO quizzes (title, description, is_published, created_by) VALUES (?, ?, ?, ?)',
      [title, description || null, isPub, req.user.id || null]
    );
    const id = result.insertId;
    res.status(201).json({ id: String(id), title, description: description || '', is_published: Boolean(isPub) });
  } catch (e) {
    console.error('POST /api/quizzes error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/quizzes/:id', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    const { title, description, is_published } = req.body || {};
    const fields = [];
    const values = [];
    if (typeof title === 'string') { fields.push('title = ?'); values.push(title); }
    if (typeof description === 'string') { fields.push('description = ?'); values.push(description); }
    if (typeof is_published === 'boolean') { fields.push('is_published = ?'); values.push(is_published ? 1 : 0); }
    if (fields.length === 0) return res.status(400).json({ error: 'Nothing to update' });
    values.push(id);
    await pool.query(`UPDATE quizzes SET ${fields.join(', ')} WHERE id = ?`, values);
    res.json({ ok: true });
  } catch (e) {
    console.error('PUT /api/quizzes/:id error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/quizzes/:id', authRequired, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
    await pool.query('DELETE FROM quizzes WHERE id = ?', [id]);
    res.json({ ok: true });
  } catch (e) {
    console.error('DELETE /api/quizzes/:id error:', e);
    res.status(500).json({ error: 'Server error' });
  }
});

// ====== REGISTER (MySQL) ======
app.post('/api/auth/register', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, password, captcha } = req.body;
    
    // Vérification CAPTCHA simple (en production, utiliser reCAPTCHA)
    if (captcha !== 'myquiz2024') {
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    const emailNorm = String(email).toLowerCase();
    const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [emailNorm]);
    if (Array.isArray(exists) && exists.length > 0) {
      return res.status(409).json({ error: 'Email déjà utilisé' });
    }

    const hash = await bcrypt.hash(password, 10);
    const role = 'user';

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, emailNorm, hash, role]
    );
    const id = result.insertId;
    const user = { id, name, email: emailNorm, role };
    const token = makeToken(user);
    return res.status(201).json({ user, token });
  } catch (e) {
    console.error('REGISTER error:', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ====== AVATAR UPLOAD ======
// Endpoint temporaire sans authentification pour test
app.post('/api/upload/avatar-test', upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier fourni' });
    }

    // Utiliser l'utilisateur ID 2 par défaut pour le test
    const userId = 2;
    const filePath = req.file.path;
    const fileName = req.file.filename;

    // Redimensionner et optimiser l'image avec Sharp
    try {
      await sharp(filePath)
        .resize(200, 200, { 
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 80 })
        .toFile(filePath.replace(path.extname(filePath), '_optimized.jpg'));
    } catch (sharpError) {
      console.error('Sharp error:', sharpError);
      // Si Sharp échoue, copier le fichier original
      fs.copyFileSync(filePath, filePath.replace(path.extname(filePath), '_optimized.jpg'));
    }

    // Supprimer l'original et renommer l'optimisé
    fs.unlinkSync(filePath);
    const optimizedPath = filePath.replace(path.extname(filePath), '_optimized.jpg');
    const finalPath = filePath.replace(path.extname(filePath), '.jpg');
    fs.renameSync(optimizedPath, finalPath);

    const avatarUrl = `/uploads/avatars/${path.basename(finalPath)}`;

    // Mettre à jour l'avatar dans la base de données
    await pool.query(
      'UPDATE users SET avatar_url = ? WHERE id = ?',
      [avatarUrl, userId]
    );

    res.json({ 
      success: true, 
      avatar_url: avatarUrl,
      message: 'Avatar mis à jour avec succès (test)'
    });

  } catch (error) {
    console.error('Avatar upload error:', error);
    
    // Supprimer le fichier en cas d'erreur
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    
    res.status(500).json({ error: 'Erreur lors de l\'upload de l\'avatar' });
  }
});

// Endpoint principal avec authentification
app.post('/api/upload/avatar', authRequired, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier fourni' });
    }

    const userId = req.user.id;
    const filePath = req.file.path;
    const fileName = req.file.filename;

    // Redimensionner et optimiser l'image avec Sharp
    try {
      await sharp(filePath)
        .resize(200, 200, { 
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 80 })
        .toFile(filePath.replace(path.extname(filePath), '_optimized.jpg'));
    } catch (sharpError) {
      console.error('Sharp error:', sharpError);
      // Si Sharp échoue, copier le fichier original
      fs.copyFileSync(filePath, filePath.replace(path.extname(filePath), '_optimized.jpg'));
    }

    // Supprimer l'original et renommer l'optimisé
    fs.unlinkSync(filePath);
    const optimizedPath = filePath.replace(path.extname(filePath), '_optimized.jpg');
    const finalPath = filePath.replace(path.extname(filePath), '.jpg');
    fs.renameSync(optimizedPath, finalPath);

    const avatarUrl = `/uploads/avatars/${path.basename(finalPath)}`;

    // Mettre à jour l'avatar dans la base de données
    await pool.query(
      'UPDATE users SET avatar_url = ? WHERE id = ?',
      [avatarUrl, userId]
    );

    res.json({ 
      success: true, 
      avatar_url: avatarUrl,
      message: 'Avatar mis à jour avec succès'
    });

  } catch (error) {
    console.error('Avatar upload error:', error);
    
    // Supprimer le fichier en cas d'erreur
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    
    res.status(500).json({ error: 'Erreur lors de l\'upload de l\'avatar' });
  }
});

// ====== BADGES ======
app.get('/api/badges', authRequired, async (req, res) => {
  try {
    const [badges] = await pool.query(`
      SELECT b.*, 
             ub.earned_at,
             ub.progress,
             CASE WHEN ub.user_id IS NOT NULL THEN 1 ELSE 0 END as is_earned
      FROM badges b
      LEFT JOIN user_badges ub ON b.id = ub.badge_id AND ub.user_id = ?
      ORDER BY b.id
    `, [req.user.id]);

    res.json({ badges });
  } catch (error) {
    console.error('Error fetching badges:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.get('/api/badges/earned', authRequired, async (req, res) => {
  try {
    const [badges] = await pool.query(`
      SELECT b.*, ub.earned_at, ub.progress
      FROM badges b
      INNER JOIN user_badges ub ON b.id = ub.badge_id
      WHERE ub.user_id = ?
      ORDER BY ub.earned_at DESC
    `, [req.user.id]);

    res.json({ badges });
  } catch (error) {
    console.error('Error fetching user badges:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Endpoint pour récupérer les détails d'un résultat
app.get('/api/results/:id/details', authRequired, async (req, res) => {
  try {
    const resultId = req.params.id;
    const userId = req.user.id;

    // Vérifier que le résultat appartient à l'utilisateur
    const [resultCheck] = await pool.query(`
      SELECT r.*, q.title as quiz_title, q.description as quiz_description
      FROM results r
      INNER JOIN quizzes q ON r.quiz_id = q.id
      WHERE r.id = ? AND r.user_id = ?
    `, [resultId, userId]);

    if (resultCheck.length === 0) {
      return res.status(404).json({ error: 'Résultat non trouvé' });
    }

    const result = resultCheck[0];

    // Récupérer les questions et réponses détaillées
    const [questions] = await pool.query(`
      SELECT 
        q.id,
        q.text as question,
        rq.user_answer,
        rq.is_correct,
        rq.time_spent,
        qe.explanation
      FROM questions q
      LEFT JOIN result_questions rq ON q.id = rq.question_id AND rq.result_id = ?
      LEFT JOIN question_explanations qe ON q.id = qe.question_id
      WHERE q.quiz_id = ?
      ORDER BY q.id
    `, [resultId, result.quiz_id]);

    // Pour chaque question, récupérer les options et la bonne réponse
    for (let question of questions) {
      const [options] = await pool.query(`
        SELECT text, is_correct 
        FROM options 
        WHERE question_id = ? 
        ORDER BY id
      `, [question.id]);
      
      question.options = options.map(opt => opt.text);
      question.correct_answer = options.find(opt => opt.is_correct)?.text || '';
    }

    res.json({
      result: {
        id: result.id,
        quiz_id: result.quiz_id,
        quiz_title: result.quiz_title,
        quiz_description: result.quiz_description,
        score: result.score,
        total_questions: result.total_questions,
        percentage: Math.round((result.score / result.total_questions) * 100),
        time_taken: result.time_taken,
        created_at: result.created_at
      },
      questions: questions.map(q => ({
        id: q.id,
        question: q.question,
        options: q.options || [],
        correct_answer: q.correct_answer,
        user_answer: q.user_answer,
        is_correct: q.is_correct,
        time_spent: q.time_spent,
        explanation: q.explanation
      }))
    });
  } catch (error) {
    console.error('Error fetching result details:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ====== FRIEND PROFILES ======
app.get('/api/friends/:id/profile', authRequired, async (req, res) => {
  try {
    const friendId = req.params.id;
    const userId = req.user.id;

    // Vérifier que l'utilisateur est bien ami avec cette personne
    const [friendship] = await pool.query(
      'SELECT * FROM friends WHERE ((user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)) AND status = "accepted"',
      [userId, friendId, friendId, userId]
    );

    if (friendship.length === 0) {
      return res.status(403).json({ error: 'Vous n\'êtes pas ami avec cette personne' });
    }

    // Récupérer les informations du profil
    const [userInfo] = await pool.query(
      'SELECT id, name, email, avatar_url, xp, level, provider, created_at FROM users WHERE id = ?',
      [friendId]
    );

    if (userInfo.length === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    const user = userInfo[0];

    // Récupérer les statistiques des quizzes
    const [stats] = await pool.query(`
      SELECT 
        COUNT(*) as total_quizzes,
        SUM(score) as total_score,
        SUM(total_questions) as total_questions,
        AVG(score / total_questions * 100) as average_score,
        MAX(created_at) as last_quiz_date
      FROM results 
      WHERE user_id = ?
    `, [friendId]);

    // Récupérer les badges
    const [badges] = await pool.query(`
      SELECT 
        CASE 
          WHEN COUNT(*) >= 10 THEN '🏆 Quiz Master'
          WHEN COUNT(*) >= 5 THEN '🎯 Expert'
          WHEN COUNT(*) >= 1 THEN '🌟 Débutant'
          ELSE '🌱 Nouveau'
        END as badge,
        CASE 
          WHEN COUNT(*) >= 10 THEN 'gold'
          WHEN COUNT(*) >= 5 THEN 'silver'
          WHEN COUNT(*) >= 1 THEN 'bronze'
          ELSE 'gray'
        END as color,
        'badge' as icon
      FROM results 
      WHERE user_id = ?
    `, [friendId]);

    // Récupérer les 5 derniers résultats
    const [recentResults] = await pool.query(`
      SELECT r.*, q.title as quiz_title, q.difficulty, q.category
      FROM results r
      JOIN quizzes q ON r.quiz_id = q.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
      LIMIT 5
    `, [friendId]);

    res.json({
      user: {
        ...user,
        email: user.provider === 'local' ? user.email : '***@***.***' // Masquer l'email pour les comptes sociaux
      },
      stats: stats[0] || {
        total_quizzes: 0,
        total_score: 0,
        total_questions: 0,
        average_score: 0,
        last_quiz_date: null
      },
      badges: badges[0] || { badge: '🌱 Nouveau', color: 'gray', icon: 'badge' },
      recentResults
    });

  } catch (error) {
    console.error('Friend profile error:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ====== SOCIAL AUTH (Google/Facebook) ======
app.post('/api/auth/social', [
  body('id').notEmpty().withMessage('ID social requis'),
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('avatar_url').isURL().withMessage('URL avatar invalide'),
  body('provider').isIn(['google', 'facebook']).withMessage('Provider invalide')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { id, name, email, avatar_url, provider } = req.body;
    const emailNorm = String(email).toLowerCase();
    
    // Vérifier si l'utilisateur existe déjà
    const [existingUsers] = await pool.query('SELECT * FROM users WHERE email = ? OR social_id = ?', [emailNorm, id]);
    let user;
    
    if (existingUsers.length > 0) {
      // Utilisateur existe, mettre à jour les infos sociales
      user = existingUsers[0];
      await pool.query(
        'UPDATE users SET social_id = ?, avatar_url = ?, updated_at = NOW() WHERE id = ?',
        [id, avatar_url, user.id]
      );
    } else {
      // Créer un nouvel utilisateur
      const [result] = await pool.query(
        'INSERT INTO users (name, email, social_id, avatar_url, provider, role, xp, level, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        [name, emailNorm, id, avatar_url, provider, 'user', 0, 1]
      );
      user = {
        id: result.insertId,
        name,
        email: emailNorm,
        social_id: id,
        avatar_url,
        provider,
        role: 'user',
        xp: 0,
        level: 1
      };
    }

    const token = makeToken(user);
    res.json({ user, token });
  } catch (e) {
    console.error('SOCIAL AUTH error:', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ====== LOGIN (MySQL) ======
app.post('/api/auth/login', [
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('password').notEmpty().withMessage('Mot de passe requis'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { email, password, captcha } = req.body;
    
    // Vérification CAPTCHA
    if (captcha !== 'myquiz2024') {
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    const emailNorm = String(email).toLowerCase();
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [emailNorm]);
    const row = Array.isArray(rows) ? rows[0] : undefined;
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(String(password), row.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const user = { id: row.id, name: row.name, email: row.email, role: row.role, avatar_url: row.avatar_url, xp: row.xp, level: row.level };
    const token = makeToken(user);
    return res.json({ user, token });
  } catch (e) {
    console.error('LOGIN error:', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ====== REGISTER (MySQL) ======
app.post('/api/auth/register', [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Le nom doit contenir entre 2 et 50 caractères'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('captcha').notEmpty().withMessage('CAPTCHA requis')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, password, captcha } = req.body;
    
    // Vérification CAPTCHA
    if (captcha !== 'myquiz2024') {
      return res.status(400).json({ error: 'CAPTCHA invalide' });
    }

    const emailNorm = String(email).toLowerCase();
    
    // Vérifier si l'utilisateur existe déjà
    const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ?', [emailNorm]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'Un utilisateur avec cet email existe déjà' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Créer l'utilisateur
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [name, emailNorm, hashedPassword, 'user', 0, 1, 1]
    );

    const user = { 
      id: result.insertId, 
      name, 
      email: emailNorm, 
      role: 'user', 
      avatar_url: null, 
      xp: 0, 
      level: 1 
    };
    const token = makeToken(user);
    return res.json({ user, token });
  } catch (e) {
    console.error('REGISTER error:', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ====== VERIFY TOKEN ======
app.get('/api/auth/verify', authRequired, (req, res) => {
  res.json({ user: req.user });
});

// Connexion aux bases de données et démarrage du serveur
async function startServer() {
  try {
    // Connexion MySQL
    await pool.query('SELECT 1');
    console.log('✅ MySQL connecté');
    
    // Connexion MongoDB pour les contacts
    await connectMongoDB();
    
    // Démarrage du serveur
    httpServer.listen(PORT, () => {
      console.log(`🚀 API MyQuiz (MySQL + MongoDB Contact) démarrée sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erreur démarrage serveur:', error);
    process.exit(1);
  }
}

startServer();
