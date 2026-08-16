const Loan = require('../models/Loan');
const Book = require('../models/Book');

// @desc    Mendapatkan seluruh data peminjaman
// @route   GET /api/loans
// @access  Protected
const getLoans = async (req, res) => {
    try {
        const loans = await Loan.find({})
            .populate('book', 'bookId title author category')
            .populate('member', 'name email');
        res.status(200).json(loans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Membuat peminjaman baru (Pinjam Buku)
// @route   POST /api/loans
// @access  Protected
const createLoan = async (req, res) => {
    try {
        const { book, member, dueDate } = req.body;

        // Validasi input wajib
        if (!book || !member || !dueDate) {
            return res.status(400).json({ message: 'Book ID, Member ID, dan Tanggal Jatuh Tempo wajib diisi' });
        }

        // Cek apakah buku ada dan stoknya masih tersedia
        const bookData = await Book.findById(book);
        if (!bookData) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }

        if (bookData.availableStock <= 0) {
            return res.status(400).json({ message: 'Stok buku habis, tidak dapat dipinjam' });
        }

        // Buat data peminjaman baru
        const loan = await Loan.create({
            book,
            member,
            dueDate
        });

        // Kurangi stok tersedia (availableStock) pada buku sebanyak 1
        bookData.availableStock -= 1;
        await bookData.save();

        res.status(201).json({ message: 'Peminjaman berhasil dicatat', loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Memproses pengembalian buku
// @route   PUT /api/loans/:id/return
// @access  Protected
const returnLoan = async (req, res) => {
    try {
        const loan = await Loan.findById(req.params.id);

        if (!loan) {
            return res.status(404).json({ message: 'Data peminjaman tidak ditemukan' });
        }

        if (loan.status === 'Dikembalikan') {
            return res.status(400).json({ message: 'Buku ini sudah dikembalikan sebelumnya' });
        }

        // Ubah status peminjaman dan catat tanggal pengembalian
        loan.status = 'Dikembalikan';
        loan.returnDate = Date.now();
        await loan.save();

        // Tambahkan kembali stok tersedia pada buku
        const bookData = await Book.findById(loan.book);
        if (bookData) {
            bookData.availableStock += 1;
            await bookData.save();
        }

        res.status(200).json({ message: 'Buku berhasil dikembalikan', loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getLoans,
    createLoan,
    returnLoan
};