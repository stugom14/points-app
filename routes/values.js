'use strict';

const express = require('express');
const router = express.Router();
const APOLLO_VALUES = require('../values');

router.get('/', (_req, res) => res.json(APOLLO_VALUES));

module.exports = router;
