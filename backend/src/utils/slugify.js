const Job = require('../models/Job');

/**
 * Auto-generate URL-friendly slug from title, company, and location
 * Format: "software-engineer-amazon-chennai"
 */
const generateSlug = async (title, company, location) => {
    // Concatenate and clean
    let slug = `${title}-${company}-${location}`
        .toLowerCase()
        .replace(/[^\w\s-]/g, '') // Remove special chars
        .replace(/\s+/g, '-')      // Replace spaces with hyphens
        .replace(/-+/g, '-')       // Replace multiple hyphens with single
        .trim();

    // Check for uniqueness
    let finalSlug = slug;
    let counter = 2;

    while (await Job.findOne({ slug: finalSlug })) {
        finalSlug = `${slug}-${counter}`;
        counter++;
    }

    return finalSlug;
};

module.exports = generateSlug;
