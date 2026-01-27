import { notFound } from "next/navigation";
import { getJobBySlug, getSimilarJobs } from "@/lib/api";
import { Job } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: job.seo.metaTitle,
    description: job.seo.metaDescription,
    openGraph: {
      title: job.seo.metaTitle,
      description: job.seo.metaDescription,
      type: "website",
    },
  };
}

export default async function JobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const similarJobs = await getSimilarJobs(slug);

  return (
    <article
      className="container"
      style={{ paddingTop: "2rem", paddingBottom: "4rem" }}
    >
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(job.schema) }}
      />

      {/* 1. Above-the-fold Hero Section */}
      <section
        style={{
          marginBottom: "3rem",
          borderBottom: "2px solid #e5e7eb",
          paddingBottom: "2rem",
        }}
      >
        <h1 style={{ marginBottom: "1rem" }}>{job.title}</h1>
        <div
          style={{
            fontSize: "1.125rem",
            color: "#666",
            marginBottom: "1.5rem",
          }}
        >
          <div style={{ marginBottom: "0.5rem" }}>
            <strong>{job.company}</strong> · {job.location}
          </div>
          {job.salary && (
            <div style={{ marginBottom: "0.5rem" }}>💰 {job.salary}</div>
          )}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              fontSize: "0.875rem",
              marginTop: "0.5rem",
            }}
          >
            <span>📋 {job.employmentType}</span>
            {job.experienceRange && <span>⏱️ {job.experienceRange}</span>}
          </div>
        </div>
        <a
          href={job.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ fontSize: "1.125rem", padding: "1rem 2rem" }}
        >
          Apply Now →
        </a>
      </section>

      {/* 2. Job Overview */}
      <section style={{ marginBottom: "3rem" }}>
        <h2>Job Overview</h2>
        <p>{job.overview}</p>
      </section>

      {/* 3. Eligibility Criteria */}
      {job.eligibility && job.eligibility.length > 0 && (
        <section style={{ marginBottom: "3rem" }}>
          <h2>Eligibility Criteria</h2>
          <ul>
            {job.eligibility.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 4. Inline Ad Placeholder (after eligibility) */}
      <section
        style={{
          marginBottom: "3rem",
          padding: "2rem",
          background: "#f9fafb",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          textAlign: "center",
          color: "#9ca3af",
        }}
      >
        <p>Advertisement</p>
      </section>

      {/* 5. Job Responsibilities */}
      {job.responsibilities && job.responsibilities.length > 0 && (
        <section style={{ marginBottom: "3rem" }}>
          <h2>Job Responsibilities</h2>
          <ul>
            {job.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 6. Selection Process (if provided) */}
      {job.selectionProcess && (
        <section style={{ marginBottom: "3rem" }}>
          <h2>Selection Process</h2>
          <p>{job.selectionProcess}</p>
        </section>
      )}

      {/* 7. Important Dates (if provided) */}
      {job.importantDates && Object.keys(job.importantDates).length > 0 && (
        <section style={{ marginBottom: "3rem" }}>
          <h2>Important Dates</h2>
          <ul>
            {Object.entries(job.importantDates).map(([key, value]) => (
              <li key={key}>
                <strong>{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 8. Application Section */}
      <section
        style={{
          marginBottom: "3rem",
          padding: "2rem",
          background: "#eff6ff",
          borderRadius: "8px",
          border: "1px solid #bfdbfe",
        }}
      >
        <h2>How to Apply</h2>
        <p style={{ marginBottom: "1rem" }}>
          Click the button below to visit the official application page.
        </p>
        <a
          href={job.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Official Application Link →
        </a>
      </section>

      {/* 9. Similar Jobs Section */}
      {similarJobs.length > 0 && (
        <section style={{ marginBottom: "3rem" }}>
          <h2>Similar Jobs</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginTop: "1.5rem",
            }}
          >
            {similarJobs.map((similarJob) => (
              <Link
                href={`/jobs/${similarJob.slug}`}
                key={similarJob._id}
                style={{
                  display: "block",
                  padding: "1.5rem",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  textDecoration: "none",
                  color: "inherit",
                  transition: "box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 6px -1px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <h3 style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>
                  {similarJob.title}
                </h3>
                <p
                  style={{
                    color: "#666",
                    fontSize: "0.875rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {similarJob.company} · {similarJob.location}
                </p>
                {similarJob.salary && (
                  <p
                    style={{
                      color: "#2563eb",
                      fontSize: "0.875rem",
                      fontWeight: "500",
                    }}
                  >
                    {similarJob.salary}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 10. Disclaimer Section */}
      <section
        style={{
          padding: "1.5rem",
          background: "#fef3c7",
          borderRadius: "8px",
          fontSize: "0.875rem",
          border: "1px solid #fbbf24",
        }}
      >
        <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>Disclaimer</h3>
        <p style={{ margin: 0 }}>
          This job posting is for informational purposes only. We are not the
          hiring organization. Please apply through the official application
          link above. Verify all details on the company's official website
          before applying.
        </p>
      </section>
    </article>
  );
}
