const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema(
  {
    // Visitor IP address (unique per visitor record)
   

    // Browser information
    browser: {
      name: {
        type: String,
        default: 'Unknown',
      },
      version: {
        type: String,
        default: 'Unknown',
      },
    },

    // Operating system information
    os: {
      name: {
        type: String,
        default: 'Unknown',
      },
      version: {
        type: String,
        default: 'Unknown',
      },
    },

    // Device type (Desktop, Mobile, Tablet, etc.)
    device: {
      type: String,
      default: 'Unknown',
    },

    // Pages visited by this visitor (unique paths)
    pagesVisited: {
      type: [String],
      default: [],
    },

    // Total number of visits
    visitCount: {
      type: Number,
      default: 1,
      min: 1,
    },

    // First visit timestamp (never changes)
    firstVisitAt: {
      type: Date,
      default: Date.now,
    },

    // Most recent visit timestamp
    lastSeenAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  },
);

// Unique index on IP address (prevents duplicate visitor records)
visitorSchema.index({ ipAddress: 1 }, { unique: true });

// Export Visitor model
module.exports = mongoose.model('Visitor', visitorSchema);