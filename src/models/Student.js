const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  // Reference to the class the student belongs to (optional)
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
