const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { SECRET } = require('../middleware/auth');

const router = express.Router();

// POST /auth/signup
router.post('/signup', async (req, res) => {
  const { email, name, password } = req.body;
  if (!email || !name || !password) return res.status(400).json({ error: 'Missing fields' });

  const hash = await bcrypt.hash(password, 10);
  try {
    const stmt = db.prepare(`
      INSERT INTO account_holders (email, name, password_hash)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(email, name, hash);
    return res.json({ success: true, id: result.lastInsertRowid });
  } catch (e) {
    return res.status(400).json({ error: 'Email already exists' });
  }
});

// POST /auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const holder = db.prepare('SELECT * FROM account_holders WHERE email = ?').get(email);
  if (!holder) return res.status(401).json({ error: 'Invalid credentials' });

  const match = await bcrypt.compare(password, holder.password_hash);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: holder.id, email: holder.email }, SECRET);
  return res.json({ access_token: token, token_type: 'Bearer' });
});

module.exports = router;