const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Membuat kerangka (Schema) untuk data User
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Nama wajib diisi']
        },
        email: {
            type: String,
            required: [true, 'Email wajib diisi'],
            unique: true // Email tidak boleh ada yang sama di database
        },
        password: {
            type: String,
            required: [true, 'Password wajib diisi'],
            minlength: 6 // Minimal panjang password 6 karakter
        }
    },
    { 
        timestamps: true // Otomatis menambahkan createdAt dan updatedAt
    }
);

// Middleware Mongoose: Otomatis melakukan Hash Password sebelum data disimpan
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method untuk mencocokkan password saat login
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;