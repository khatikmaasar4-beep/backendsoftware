const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  // Reference to the teacher who owns the class
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
  // Optional description or schedule info
  description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);
