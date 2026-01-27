const express = require('express');
const router = express.Router();

// Import route modules
const jobRoutes = require('./jobs');

// Jobs endpoints
router.use('/jobs', jobRoutes);



module.exports = router;
