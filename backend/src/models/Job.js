const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    slug: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    salary: {
        type: String,
        trim: true
    },
    overview: {
        type: String,
        required: true
    },
    employmentType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
        required: true
    },
    experienceRange: {
        type: String,
        trim: true
    },
    eligibility: [{
        type: String
    }],
    responsibilities: [{
        type: String
    }],
    selectionProcess: {
        type: String
    },
    importantDates: {
        type: Map,
        of: String
    },
    applyUrl: {
        type: String,
        required: true,
        validate: {
            validator: function (v) {
                return /^https?:\/\/.+/.test(v);
            },
            message: 'Invalid URL format'
        }
    },
    validThrough: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    seo: {
        metaTitle: String,
        metaDescription: String
    },
    schema: {
        type: Object
    }
}, {
    timestamps: true
});

// Compound index for active and non-expired jobs
jobSchema.index({ isActive: 1, validThrough: 1 });

// Index on company for similar jobs query
jobSchema.index({ company: 1 });

module.exports = mongoose.model('Job', jobSchema);
