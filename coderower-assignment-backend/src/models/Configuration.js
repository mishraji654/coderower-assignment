const mongoose = require('mongoose');

const configurationSchema = new mongoose.Schema(
  {
    configId: { type: String, required: true, unique: true },
    matrix: {
      type: [[String]], // 2D array of strings
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.every(row => Array.isArray(row)),
        message: 'matrix must be a 2D array'
      }
    },
    remark: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Configuration', configurationSchema);
