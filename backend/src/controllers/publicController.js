const Job = require('../models/Job');

// GET /api/jobs
const getAllActiveJobs = async (req, res) => {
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
};

// GET /api/jobs/:slug
const getJobBySlug = async (req, res) => {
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
};

// GET /api/jobs/:slug/similar
const getSimilarJobs = async (req, res) => {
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
};

module.exports = {
    getAllActiveJobs,
    getJobBySlug,
    getSimilarJobs
};
