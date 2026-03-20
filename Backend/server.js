const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Routes
const authRoutes = require('./src/routes/authRoutes');
const folderRoutes = require('./src/routes/folderRoutes');
const fileRoutes = require('./src/routes/fileRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');

const app = express();

// ✅ CORS FIX (VERY IMPORTANT)
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Middlewares
app.use(express.json());

// ✅ Mount all routes
app.use('/auth', authRoutes);
app.use('/folders', folderRoutes);
app.use('/files', fileRoutes);
app.use('/dashboard', dashboardRoutes);

// Health check route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});