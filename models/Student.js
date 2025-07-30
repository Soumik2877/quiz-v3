const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  className: String,
  section: String,
  rollNo: String,
  answers: [[String]],
  score: Number,
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Student', studentSchema);
