
const connectToMongo = require('./db');
const express = require('express')
const cors = require('cors');
require('dotenv').config();

const app = express()
const port = process.env.PORT || 8000;

// Connect to MongoDB asynchronously
connectToMongo();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const notesRoutes = require('./routes/notes');

// Root route
app.get('/', (req, res) => {
    res.send('iNotebook Backend API');
});

// ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

console.log('Routes registered: /api/auth and /api/notes');

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

