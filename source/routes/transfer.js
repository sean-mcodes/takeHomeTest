const exporess = require('express');
const db = require('../db')
const auth = require('../middleware/auth')

const router = express.Router();

router.post('/', auth, (req, res) => {
  const { fromAccountId, toAccountId, amount_cents } = req.body;

  const from = db.prepare('SELECT * FROM accounts WHERE id = ? AND holder_id = ?').get(fromAccountId, req.user.id);
  const to = db.prepare('SELECT * FROM accounts WHERE id = ?').get(toAccountId);

  if (!from) return res.status(403).json({ error: 'Invalid source account' });
  if (!to) return res.status(400).json({ error: 'Destination account not found' });
  if (from.balance_cents < amount_cents) return res.status(400).json({ error: 'Insufficient funds' });

  const transaction = db.transaction(() => {
    db.prepare('UPDATE accounts SET balance_cents = balance_cents - ? WHERE id = ?').run(amount_cents, from.id);
    db.prepare('UPDATE accounts SET balance_cents = balance_cents + ? WHERE id = ?').run(amount_cents, to.id);

    db.prepare('INSERT INTO transactions (account_id, amount_cents, type, description) VALUES (?, ?, ?, ?)').run(from.id, -amount_cents, 'debit', `Transfer to account ${to.id}`);
    db.prepare('INSERT INTO transactions (account_id, amount_cents, type, description) VALUES (?, ?, ?, ?)').run(to.id, amount_cents, 'credit', `Transfer from account ${from.id}`);
  });

  transaction();
  res.json({ success: true });
});

module.exports = router;