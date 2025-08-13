const exporess = require('express');
const db = require('../db')
const auth = require('../middleware/auth')

const router = express.Router();

// Create account
router.post('/', auth, (req, res) => {
  const { type, initialDeposit = 0 } = req.body;
  const stmt = db.prepare(`
    INSERT INTO accounts (holder_id, type, balance_cents)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(req.user.id, type, initialDeposit);
  res.json({ id: result.lastInsertRowid });
});

//list accounts
router.get('/', auth, (req, res) => {
  const accounts = db.prepare('SELECT * FROM accounts WHERE holder_id = ?').all(req.user.id);
  res.json(accounts);
})

module.exports = router;