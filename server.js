'use strict';

const express = require('express');
const path = require('path');
const { migrate } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Clean URL routing for multi-page app
app.get('/history',    (_req, res) => res.sendFile(path.join(__dirname, 'public', 'history.html')));
app.get('/leaderboard', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'leaderboard.html')));

app.use('/api/award',       require('./routes/award'));
app.use('/api/members',     require('./routes/members'));
app.use('/api/history',     require('./routes/history'));
app.use('/api/leaderboard', require('./routes/leaderboard'));
app.use('/api/values',      require('./routes/values'));

migrate();

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
