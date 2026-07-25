const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const auditRoute = require('./src/routes/audit');

const app = express();
const PORT = process.env.PORT || 3000;

// --------------- Middleware ---------------
app.use(
  helmet({
    contentSecurityPolicy: false, // Allow inline styles/scripts for the frontend
  })
);
app.use(cors());
app.use(express.json());

// --------------- Static Files ---------------
app.use(express.static(path.join(__dirname, 'public')));

// --------------- API Routes ---------------
app.use('/api/audit', auditRoute);

// --------------- Fallback ---------------
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --------------- Error Handler ---------------
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error.',
  });
});

// --------------- Start Server ---------------
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Page Pulse is running at http://localhost:${PORT}`);
  });
}

module.exports = app; // Export for testing with supertest
