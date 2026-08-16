const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// 1. Load environment variables dari file .env
dotenv.config();

// 2. Inisialisasi Express
const app = express();

// 3. Menghubungkan ke Database MongoDB
connectDB();

// 4. Middleware Keamanan & Parsing (Sesuai Syarat Proyek)
app.use(helmet()); // Mengamankan HTTP headers
app.use(cors());   // Mengizinkan frontend (React) untuk mengakses API ini
app.use(express.json()); // Memungkinkan server membaca data format JSON dari request body


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/loans', require('./routes/loanRoutes'));
app.use('/api/members', require('./routes/memberRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// 5. Route Dasar untuk Testing
app.get('/', (req, res) => {
    res.json({ message: 'API Secure UNSIA Library Berjalan 🚀' });
});

// 6. Global Error Handling Middleware (Sesuai Syarat Proyek)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Terjadi kesalahan pada internal server!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error' 
    });
});

// 7. Menjalankan Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server backend berjalan di http://localhost:${PORT}`);
});