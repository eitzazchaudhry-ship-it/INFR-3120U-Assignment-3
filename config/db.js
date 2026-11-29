// config/db.js
// Connects to MongoDB Atlas. The connection string is read from .env,
// so the username and password are never stored in the code.
const mongoose = require('mongoose');

function connectDB() {
  return mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB Error:', err.message));
}

module.exports = connectDB;