// models/Assignment.js
// Schema for one assignment document in MongoDB
const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title:    { type: String, required: true, trim: true },
  course:   { type: String, required: true, trim: true },
  dueDate:  { type: Date, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status:   { type: String, enum: ['Not Started', 'In Progress', 'Done'], default: 'Not Started' },
  notes:    { type: String, trim: true }
}, { timestamps: true }); // adds createdAt and updatedAt for us

// third argument is the collection name in Atlas
module.exports = mongoose.model('Assignment', assignmentSchema, 'assignments');