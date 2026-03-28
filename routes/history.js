'use strict';

const express = require('express');
const router = express.Router();
const { db } = require('../db');

router.get('/', (req, res) => {
  const { member_id, value } = req.query;
  const limit = Math.min(Number(req.query.limit) || 50, 200);
  const offset = Number(req.query.offset) || 0;

  const conditions = [];
  const params = [];

  if (member_id) { conditions.push('a.member_id = ?'); params.push(Number(member_id)); }
  if (value)     { conditions.push('a.value = ?');     params.push(value); }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

  const rows = db.prepare(`
    SELECT a.*, m.name AS member_name
    FROM awards a
    JOIN members m ON m.id = a.member_id
    ${where}
    ORDER BY a.awarded_at DESC
    LIMIT ? OFFSET ?
  `).all(...params, limit, offset);

  res.json(rows);
});

module.exports = router;
