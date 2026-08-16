const Book = require('../models/Book');
const Member = require('../models/Member');
const Loan = require('../models/Loan');

// @desc    Mengambil data ringkasan untuk dashboard
// @route   GET /api/dashboard/summary
// @access  Protected
const getDashboardSummary = async (req, res) => {
    try {
        const totalBooks = await Book.countDocuments();
        const totalMembers = await Member.countDocuments();
        const totalLoans = await Loan.countDocuments();

        // Menghitung total seluruh stok buku yang tersedia di perpustakaan
        const books = await Book.find({});
        const totalAvailableStock = books.reduce((acc, book) => acc + book.availableStock, 0);

        res.status(200).json({
            totalBooks,
            totalMembers,
            totalLoans,
            totalAvailableStock
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getDashboardSummary
};