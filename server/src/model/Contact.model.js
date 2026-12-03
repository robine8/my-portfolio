
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    ipAddress: {
      type: String,
      select: false,
    },

    userAgent: {
      type: String,
      select: false,
    },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

contactSchema.index({ email: 1 });

module.exports = mongoose.model('Contact', contactSchema);
