const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/:accountId', auth, (req, res) => {
  const { days = 30 } = req.query;
  const account = db.prepare('SELECT * FROM accounts WHERE id = ? AND holder_id = ?').get(req.params.accountId, req.user.id);
  if (!account) return res.status(403).json({ error: 'Not your account' });

  const txns = db.prepare(`
    SELECT * FROM transactions
    WHERE account_id = ? AND datetime(created_at) >= datetime('now', ?)
  `).all(account.id, `-${days} days`);

  res.json({ account, transactions: txns });
});

module.exports = router;