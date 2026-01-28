const express = require('express');
const router = express.Router();
const {
    getJobBySlug,
    getSimilarJobs,
    getAllActiveJobs
} = require('../controllers/publicController');

// GET /api/jobs - Get all active jobs
router.get('/', getAllActiveJobs);

// GET /api/jobs/:slug - Get single job by slug
router.get('/:slug', getJobBySlug);

// GET /api/jobs/:slug/similar - Get similar jobs
router.get('/:slug/similar', getSimilarJobs);

module.exports = router;
