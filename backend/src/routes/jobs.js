const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const auth = require('../middleware/auth');
const generateSlug = require('../utils/slugify');
const generateSEO = require('../utils/seoGenerator');

// PUBLIC ENDPOINTS (no auth)

/**
 * GET /api/jobs/:slug
 * Fetch single job by slug
 * Returns 404 if job is inactive, expired, or not found
 */
router.get('/:slug', async (req, res) => {
    try {
        const job = await Job.findOne({
            slug: req.params.slug,
            isActive: true,
            validThrough: { $gt: new Date() }
        });

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        res.json(job);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/jobs/:slug/similar
 * Dynamically compute similar jobs
 * Logic: same location OR same company (exclude current job)
 */
router.get('/:slug/similar', async (req, res) => {
    try {
        const currentJob = await Job.findOne({ slug: req.params.slug });

        if (!currentJob) {
            return res.json([]);
        }

        const similarJobs = await Job.find({
            _id: { $ne: currentJob._id },
            isActive: true,
            validThrough: { $gt: new Date() },
            $or: [
                { location: currentJob.location },
                { company: currentJob.company }
            ]
        })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('slug title company location salary employmentType');

        res.json(similarJobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/jobs
 * Fetch all active, non-expired jobs
 */
router.get('/', async (req, res) => {
    try {
        const { location, company, limit = 20 } = req.query;

        const filter = {
            isActive: true,
            validThrough: { $gt: new Date() }
        };

        if (location) filter.location = location;
        if (company) filter.company = company;

        const jobs = await Job.find(filter)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .select('slug title company location salary employmentType createdAt');

        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ADMIN ENDPOINTS (require auth)

/**
 * GET /api/admin/jobs
 * Fetch ALL jobs (including inactive/expired)
 */
router.get('/admin/all', auth, async (req, res) => {
    try {
        const jobs = await Job.find()
            .sort({ createdAt: -1 })
            .select('_id slug title company location isActive validThrough createdAt');

        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * POST /api/jobs
 * Create new job (admin-protected)
 * Auto-generates: slug, seo, schema
 */
router.post('/', auth, async (req, res) => {
    try {
        const jobData = req.body;

        // Validate required fields
        const required = ['title', 'company', 'location', 'overview', 'employmentType', 'applyUrl', 'validThrough'];
        for (const field of required) {
            if (!jobData[field]) {
                return res.status(400).json({ error: `${field} is required` });
            }
        }

        // Validate validThrough is future date
        if (new Date(jobData.validThrough) <= new Date()) {
            return res.status(400).json({ error: 'validThrough must be a future date' });
        }

        // Auto-generate slug
        jobData.slug = await generateSlug(jobData.title, jobData.company, jobData.location);

        // Auto-generate SEO
        const seoData = generateSEO(jobData);
        jobData.seo = {
            metaTitle: seoData.metaTitle,
            metaDescription: seoData.metaDescription
        };
        jobData.schema = seoData.schema;

        const job = new Job(jobData);
        await job.save();

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * PUT /api/jobs/:id
 * Update existing job (admin-protected)
 * Re-generates: seo, schema (NOT slug)
 */
router.put('/:id', auth, async (req, res) => {
    try {
        const jobData = req.body;
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        // Update fields
        Object.keys(jobData).forEach(key => {
            if (key !== 'slug' && key !== '_id') {
                job[key] = jobData[key];
            }
        });

        // Re-generate SEO
        const seoData = generateSEO(job);
        job.seo = {
            metaTitle: seoData.metaTitle,
            metaDescription: seoData.metaDescription
        };
        job.schema = seoData.schema;

        await job.save();
        res.json(job);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * PATCH /api/jobs/:id/status
 * Toggle active status (admin-protected)
 */
router.patch('/:id/status', auth, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        job.isActive = !job.isActive;
        await job.save();

        res.json(job);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * DELETE /api/jobs/:id
 * Delete job (admin-protected)
 */
router.delete('/:id', auth, async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
