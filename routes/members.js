'use strict';

const express = require('express');
const router = express.Router();
const { db } = require('../db');

router.get('/', (_req, res) => {
  res.json(db.prepare('SELECT * FROM members ORDER BY name ASC').all());
});

router.post('/', (req, res) => {
  const name = String(req.body?.name ?? '').trim();
  if (!name) return res.status(400).json({ error: 'name is required' });

  try {
    const { lastInsertRowid } = db.prepare('INSERT INTO members (name) VALUES (?)').run(name);
    res.status(201).json(db.prepare('SELECT * FROM members WHERE id = ?').get(lastInsertRowid));
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ error: 'A member with that name already exists' });
    }
    throw err;
  }
});

module.exports = router;
