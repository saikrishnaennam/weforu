/**
 * Auto-generate SEO metadata and JobPosting JSON-LD schema
 */
const generateSEO = (jobData) => {
    // Meta Title: "{title} at {company} – {location} | Apply Now"
    const metaTitle = `${jobData.title} at ${jobData.company} – ${jobData.location} | Apply Now`;

    // Meta Description: First 155 chars, truncate at last complete word
    let metaDescription = jobData.overview;
    if (metaDescription.length > 155) {
        metaDescription = metaDescription.substring(0, 155);
        const lastSpace = metaDescription.lastIndexOf(' ');
        if (lastSpace > 0) {
            metaDescription = metaDescription.substring(0, lastSpace);
        }
        metaDescription += '...';
    }

    // JobPosting JSON-LD Schema
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: jobData.title,
        description: jobData.overview,
        datePosted: new Date().toISOString().split('T')[0],
        validThrough: new Date(jobData.validThrough).toISOString().split('T')[0],
        employmentType: jobData.employmentType.toUpperCase().replace('-', '_'),
        hiringOrganization: {
            '@type': 'Organization',
            name: jobData.company
        },
        jobLocation: {
            '@type': 'Place',
            address: {
                '@type': 'PostalAddress',
                addressLocality: jobData.location
            }
        },
        directApply: true,
        applicationContact: {
            '@type': 'ContactPoint',
            url: jobData.applyUrl
        }
    };

    return {
        metaTitle,
        metaDescription,
        schema
    };
};

module.exports = generateSEO;
