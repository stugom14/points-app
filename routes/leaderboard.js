'use strict';

const express = require('express');
const router = express.Router();
const { db } = require('../db');

router.get('/', (_req, res) => {
  const totals = db.prepare(`
    SELECT m.id, m.name, COALESCE(SUM(a.points), 0) AS total_points
    FROM members m
    LEFT JOIN awards a ON a.member_id = m.id
    GROUP BY m.id, m.name
    ORDER BY total_points DESC, m.name ASC
  `).all();

  const breakdown = db.prepare(`
    SELECT member_id, value, SUM(points) AS points
    FROM awards
    GROUP BY member_id, value
  `).all();

  const map = {};
  for (const r of breakdown) {
    (map[r.member_id] ??= {})[r.value] = r.points;
  }

  res.json(totals.map(m => ({
    ...m,
    total_points: Number(m.total_points),
    breakdown: map[m.id] ?? {},
  })));
});

module.exports = router;
