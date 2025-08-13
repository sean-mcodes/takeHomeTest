const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, (req, res) => {
  const { account_id, last4, brand } = req.body;
  const account = db.prepare('SELECT * FROM accounts WHERE id = ? AND holder_id = ?').get(account_id, req.user.id);
  if (!account) return res.status(403).json({ error: 'Not your account' });

  const result = db.prepare(`
    INSERT INTO cards (account_id, last4, brand) VALUES (?, ?, ?)
  `).run(account_id, last4, brand);

  res.json({ id: result.lastInsertRowid });
});

router.get('/:accountId', auth, (req, res) => {
  const account = db.prepare('SELECT * FROM accounts WHERE id = ? AND holder_id = ?').get(req.params.accountId, req.user.id);
  if (!account) return res.status(403).json({ error: 'Not your account' });

  const cards = db.prepare('SELECT * FROM cards WHERE account_id = ?').all(account.id);
  res.json(cards);
});

module.exports = router;