// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes (we will add route files later)
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});

// Connect to DB and start server
const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
