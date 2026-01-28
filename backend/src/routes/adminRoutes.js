const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    getAllJobs,
    createJob,
    updateJob,
    toggleJobStatus,
    deleteJob
} = require('../controllers/adminController');

// GET /api/jobs/admin/all
router.get('/admin/all', auth, getAllJobs);

// POST /api/jobs
router.post('/', auth, createJob);

// PUT /api/jobs/:id
router.put('/:id', auth, updateJob);

// PATCH /api/jobs/:id/status
router.patch('/:id/status', auth, toggleJobStatus);

// DELETE /api/jobs/:id
router.delete('/:id', auth, deleteJob);

module.exports = router;
