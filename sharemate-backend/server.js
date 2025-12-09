// server.js
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware
app.use(express.json()); // for parsing JSON requests

// ----- CONNECT TO MONGODB -----
// Replace <username>, <password>, <cluster-url>, <dbname> with your Atlas info
mongoose
  .connect("mongodb+srv://likitha:likitha123@cluster0.sdlj3g8.mongodb.net/sharemate?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));



// ----- IMPORT ROUTES -----
const authRoutes = require('./routes/auth');
const itemRoutes = require('./routes/items');
const messageRoutes = require('./routes/messages');

// ----- USE ROUTES -----
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/messages', messageRoutes);

// ----- SIMPLE ROOT ENDPOINT -----
app.get('/', (req, res) => {
    res.send('ShareMate Backend is running!');
});

// ----- START SERVER -----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
