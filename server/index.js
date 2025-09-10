// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// config
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// middlewares
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

// route test
app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ts: new Date().toISOString() });
  });

app.get('/', (_req, res) => res.send('MyQuiz API is running. Try GET /api/health'));

  

// start server
app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
