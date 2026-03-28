'use strict';

const express = require('express');
const router = express.Router();
const { db } = require('../db');
const APOLLO_VALUES = require('../values');

router.post('/', (req, res) => {
  const { member_id, value, awarded_by, note, points = 1 } = req.body;

  if (!member_id || !value || !String(awarded_by ?? '').trim()) {
    return res.status(400).json({ error: 'member_id, value, and awarded_by are required' });
  }
  if (!APOLLO_VALUES.includes(value)) {
    return res.status(400).json({ error: `value must be one of: ${APOLLO_VALUES.join(', ')}` });
  }
  if (typeof points !== 'number' || points < 1 || points > 10) {
    return res.status(400).json({ error: 'points must be a number between 1 and 10' });
  }

  const member = db.prepare('SELECT id FROM members WHERE id = ?').get(member_id);
  if (!member) return res.status(404).json({ error: 'Member not found' });

  const { lastInsertRowid } = db.prepare(
    'INSERT INTO awards (member_id, value, points, awarded_by, note) VALUES (?, ?, ?, ?, ?)'
  ).run(member_id, value, points, String(awarded_by).trim(), note ? String(note).trim() : null);

  res.status(201).json(db.prepare('SELECT * FROM awards WHERE id = ?').get(lastInsertRowid));
});

module.exports = router;
