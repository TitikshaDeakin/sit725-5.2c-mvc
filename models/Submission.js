const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
