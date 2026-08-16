const express = require('express');
const router = express.Router();
const { getMembers, createMember } = require('../controllers/memberController');

// Mengarahkan GET /api/members dan POST /api/members
router.route('/').get(getMembers).post(createMember);

module.exports = router;