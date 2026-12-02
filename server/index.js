
require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');

let dbPromise;

const ensureDB = () => {
  if (!dbPromise) {
    dbPromise = connectDB().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }

  return dbPromise;
};

// Vercel serverless handler
module.exports = async (req, res) => {
  try {
    await ensureDB();
    return app(req, res);
  } catch (error) {
    console.error('[server] initialization failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Server initialization failed',
    });
  }
};

// Local development server
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  ensureDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`[server] running locally on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error('[server] failed to start:', error.message);
      process.exit(1);
    });
}
