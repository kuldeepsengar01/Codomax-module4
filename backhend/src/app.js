const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('../src/routes/auth.routes');
const blogRoutes = require('../src/routes/blog.routes');

const app = express();


// Middleware
app.use(express.json());

app.use(cookieParser());


// CORS
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5500',
        'http://localhost:5500'
    ],
    credentials: true
}));


// User APIs
app.use('/api', authRoutes);


// Blog APIs
app.use('/api', blogRoutes);


module.exports = app;