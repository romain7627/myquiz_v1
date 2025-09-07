// Seed minimal quizzes with coding categories
require('dotenv').config();
const { pool } = require('../config/db_mysql');

async function run() {
  try {
    // Ensure base tables exist (lightweight)
    await pool.query("CREATE DATABASE IF NOT EXISTS `" + (process.env.DB_NAME || 'myquiz') + "`");

    const quizzes = [
      { title: 'JavaScript – Bases', description: 'Variables, types, conditions', difficulty: 'debutant', category: 'JavaScript' },
      { title: 'TypeScript – Types', description: 'Types, interfaces, generics', difficulty: 'intermediaire', category: 'TypeScript' },
      { title: 'React – Hooks', description: 'useState, useEffect, memo', difficulty: 'intermediaire', category: 'React' },
      { title: 'Node.js – API', description: 'Express, middlewares, JWT', difficulty: 'expert', category: 'Node' },
      { title: 'SQL – Requêtes', description: 'SELECT, JOIN, GROUP BY', difficulty: 'debutant', category: 'SQL' },
    ];

    for (const q of quizzes) {
      const [exists] = await pool.query('SELECT id FROM quizzes WHERE title = ? LIMIT 1', [q.title]);
      let quizId;
      if (Array.isArray(exists) && exists.length) {
        quizId = exists[0].id;
      } else {
        const [res] = await pool.query(
        'INSERT INTO quizzes (title, description, difficulty, category, is_published) VALUES (?, ?, ?, ?, 1)',
        [q.title, q.description, q.difficulty, q.category]
      );
        quizId = res.insertId;
      }
      // More questions/options by difficulty
      const [q1] = await pool.query('INSERT INTO questions (quiz_id, text) VALUES (?, ?)', [quizId, 'Question 1 ?']);
      const q1id = q1.insertId;
      await pool.query('INSERT INTO options (question_id, text, is_correct) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)', [
        q1id, 'Réponse A', 1,
        q1id, 'Réponse B', 0,
        q1id, 'Réponse C', 0,
      ]);
      const [q2] = await pool.query('INSERT INTO questions (quiz_id, text) VALUES (?, ?)', [quizId, 'Question 2 ?']);
      const q2id = q2.insertId;
      await pool.query('INSERT INTO options (question_id, text, is_correct) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)', [
        q2id, 'Réponse A', 0,
        q2id, 'Réponse B', 1,
        q2id, 'Réponse C', 0,
      ]);
      if (q.difficulty !== 'debutant') {
        const [q3] = await pool.query('INSERT INTO questions (quiz_id, text) VALUES (?, ?)', [quizId, 'Question 3 (avancée) ?']);
        const q3id = q3.insertId;
        await pool.query('INSERT INTO options (question_id, text, is_correct) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)', [
          q3id, 'Réponse A', 0,
          q3id, 'Réponse B', 0,
          q3id, 'Réponse C', 1,
        ]);
      }
    }

    console.log('✅ Seed terminé');
  } catch (e) {
    console.error('Seed failed:', e);
    process.exit(1);
  } finally {
    pool.end();
  }
}

run();


