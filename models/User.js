// models/User.js
// A person who logged in with Google or GitHub
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  provider:    { type: String, required: true, enum: ['google', 'github'] },
  providerId:  { type: String, required: true },
  displayName: { type: String, trim: true },
  email:       { type: String, trim: true },
  photo:       { type: String, trim: true }
}, { timestamps: true });

// the same Google or GitHub account can only exist once
userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema, 'users');