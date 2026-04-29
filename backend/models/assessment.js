const mongoose = require('mongoose');

const AssessmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  education: { type: String, required: true },
  interests: { type: String, required: true },
  financialPref: { type: String, required: true },
  careerType: { type: String, required: true },
  roadmap: { type: Object, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Assessment', AssessmentSchema);