const express = require('express');
const router = express.Router();

const publicRoutes = require('./publicRoutes');
const adminRoutes = require('./adminRoutes');

router.use('/jobs', publicRoutes);
router.use('/jobs', adminRoutes);

module.exports = router;
