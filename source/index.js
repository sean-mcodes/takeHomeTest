const express = require('express');
const bodyParser = require('body-parser');
const runMigrations = require('./migrate');

const authRoutes = require('./routes/auth');
const holdersRoutes = require('./routes/holders');
const accountsRoutes = require('./routes/accounts');
const transactionsRoutes = require('./routes/transactions');
const transferRoutes = require('./routes/transfer');
const cardsRoutes = require('./routes/cards');
const statementsRoutes = require('./routes/statements');

const app = express();
app.use(bodyParser.json());

// Run DB migrations
runMigrations();

// Routes
app.use('/auth', authRoutes);
app.use('/holders', holdersRoutes);
app.use('/accounts', accountsRoutes);
app.use('/transactions', transactionsRoutes);
app.use('/transfer', transferRoutes);
app.use('/cards', cardsRoutes);
app.use('/statements', statementsRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));