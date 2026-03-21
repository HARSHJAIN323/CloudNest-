const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Routes
const authRoutes = require('./src/routes/authRoutes');
const folderRoutes = require('./src/routes/folderRoutes');
const fileRoutes = require('./src/routes/fileRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');

const app = express();

// ✅ FIXED CORS
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://cloud-nest-jhz6qu11w-harshjain323s-projects.vercel.app"
  ],
  credentials: true
}));

// Middlewares
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/folders', folderRoutes);
app.use('/files', fileRoutes);
app.use('/dashboard', dashboardRoutes);

// Health route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ✅ IMPORTANT FOR VERCEL
module.exports = app;