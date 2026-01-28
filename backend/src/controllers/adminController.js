const Job = require('../models/Job');
const generateSlug = require('../utils/slugify');
const generateSEO = require('../utils/seoGenerator');

// GET /api/jobs/admin/all
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .sort({ createdAt: -1 })
            .select('_id slug title company location isActive validThrough createdAt');

        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST /api/jobs
const createJob = async (req, res) => {
    try {
        const jobData = req.body;

        const required = ['title', 'company', 'location', 'overview', 'employmentType', 'applyUrl', 'validThrough'];
        for (const field of required) {
            if (!jobData[field]) {
                return res.status(400).json({ error: `${field} is required` });
            }
        }

        if (new Date(jobData.validThrough) <= new Date()) {
            return res.status(400).json({ error: 'validThrough must be a future date' });
        }

        jobData.slug = await generateSlug(jobData.title, jobData.company, jobData.location);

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
};

// PUT /api/jobs/:id
const updateJob = async (req, res) => {
    try {
        const jobData = req.body;
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        Object.keys(jobData).forEach(key => {
            if (key !== 'slug' && key !== '_id') {
                job[key] = jobData[key];
            }
        });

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
};

// PATCH /api/jobs/:id/status
const toggleJobStatus = async (req, res) => {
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
};

// DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({ error: 'Job not found' });
        }

        res.json({ message: 'Job deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllJobs,
    createJob,
    updateJob,
    toggleJobStatus,
    deleteJob
};
