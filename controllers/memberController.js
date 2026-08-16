const Member = require('../models/Member');

// @desc    Mendapatkan seluruh data member
// @route   GET /api/members
// @access  Protected
const getMembers = async (req, res) => {
    try {
        const members = await Member.find({});
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Menambahkan data member baru
// @route   POST /api/members
// @access  Protected
const createMember = async (req, res) => {
    try {
        const { memberID, name, email, phone } = req.body;

        if (!memberID || !name || !email || !phone) {
            return res.status(400).json({ message: 'Semua kolom wajib diisi' });
        }

        const member = await Member.create({
            memberID,
            name,
            email,
            phone
        });

        res.status(201).json(member);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'MemberID atau Email sudah terdaftar' });
        }
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    getMembers,
    createMember
};