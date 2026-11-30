const UAParser = require('ua-parser-js');
const Visitor = require('../model/Visitor.model');

// Track a visitor
const trackVisitor = async (req, res, next) => {
  try {
    const { path, newSession = false } = req.body;

    // Validate page path
    if (typeof path !== 'string' || !path.trim()) {
      return res.status(400).json({
        success: false,
        message: 'A valid path is required',
      });
    }

    const ipAddress = req.ip;

    // Parse browser, OS, and device information
    const parser = new UAParser(req.headers['user-agent']);

    const browser = parser.getBrowser();
    const os = parser.getOS();
    const device = parser.getDevice();

    const visitorData = {
      ipAddress,
      browser: {
        name: browser.name || 'Unknown',
        version: browser.version || 'Unknown',
      },
      os: {
        name: os.name || 'Unknown',
        version: os.version || 'Unknown',
      },
      device: device.type || 'desktop',
    };

    // Check whether this IP already exists
    const existing = await Visitor.findOne({ ipAddress }).lean();

    // ---------------- NEW VISITOR ----------------
    if (!existing) {
      try {
        await Visitor.create({
          ...visitorData,
          pagesVisited: [path.trim()],
          visitCount: 1,
          firstVisitAt: new Date(),
          lastSeenAt: new Date(),
        });

        return res.status(200).json({
          success: true,
          message: 'Visitor tracked successfully',
        });
      } catch (error) {
        // If two requests create the same IP simultaneously,
        // the unique index prevents duplicate records.
        if (error.code !== 11000) {
          throw error;
        }

        // Another request created this visitor first.
        // Continue below and update the existing record.
      }
    }

    // ---------------- EXISTING VISITOR ----------------
    const update = {
      $set: {
        lastSeenAt: new Date(),
        browser: visitorData.browser,
        os: visitorData.os,
        device: visitorData.device,
      },
      $addToSet: {
        pagesVisited: path.trim(),
      },
    };

    // Increment visit count only for a new session
    if (newSession === true) {
      update.$inc = { visitCount: 1 };
    }

    await Visitor.findOneAndUpdate(
      { ipAddress },
      update,
      {
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: 'Visitor updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Update last-seen timestamp (heartbeat)
const heartbeat = async (req, res, next) => {
  try {
    const ipAddress = req.ip;

    await Visitor.updateOne(
      { ipAddress },
      {
        $set: {
          lastSeenAt: new Date(),
        },
      },
    );

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

// Get all visitors (Admin)
const getVisitors = async (req, res, next) => {
  try {
    const visitors = await Visitor.find()
      .sort({ firstVisitAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: visitors.length,
      data: visitors,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  trackVisitor,
  heartbeat,
  getVisitors,
};