const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  userId: {
    type: String,
    default: 'default-user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Reminder', reminderSchema);
