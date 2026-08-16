const express = require('express');
const router = express.Router();
const { getLoans, createLoan, returnLoan } = require('../controllers/loanController');

// Rute untuk mendapatkan semua data pinjam & membuat pinjaman baru
router.route('/').get(getLoans).post(createLoan);

// Rute untuk mengembalikan buku berdasarkan ID peminjaman (Loan ID)
router.route('/:id/return').put(returnLoan);

module.exports = router;