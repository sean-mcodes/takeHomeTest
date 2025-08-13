const express = require('express')
const db = require('../db')
const auth = require('../middleware/auth')

const router = express.Router();

router.get('/me', auth, (req, res) => {
  const holder = db.prepare('SELECT id, email, name, is_active, created_at FROM account_holders WHERE id = ?').get(req.user.id);
  res.json(holder);
})

module.exports = router;