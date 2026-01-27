import Link from "next/link";
import { getAllActiveJobs } from "@/lib/api";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Portal - Find Your Dream Job",
  description: "Browse the latest job opportunities from top companies",
};

export default async function HomePage() {
  const jobs = await getAllActiveJobs();

  return (
    <div
      className="container"
      style={{ paddingTop: "3rem", paddingBottom: "4rem" }}
    >
      {/* Header */}
      <header style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
          Find Your Dream Job
        </h1>
        <p style={{ fontSize: "1.125rem", color: "#666" }}>
          Browse {jobs.length} active job{jobs.length !== 1 ? "s" : ""} from top
          companies
        </p>
      </header>

      {/* Job Listings */}
      {jobs.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            background: "#f9fafb",
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
          }}
        >
          <h2 style={{ color: "#666", fontSize: "1.25rem" }}>
            No jobs available at the moment
          </h2>
          <p style={{ color: "#9ca3af", marginTop: "0.5rem" }}>
            Check back soon for new opportunities!
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {jobs.map((job) => (
            <Link
              key={job._id}
              href={`/jobs/${job.slug}`}
              style={{
                display: "block",
                padding: "1.5rem",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                textDecoration: "none",
                color: "inherit",
                transition: "all 0.2s",
                background: "#fff",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 8px 16px -4px rgba(0,0,0,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <h2
                style={{
                  fontSize: "1.25rem",
                  marginBottom: "0.75rem",
                  color: "#1a1a1a",
                }}
              >
                {job.title}
              </h2>

              <div style={{ marginBottom: "1rem" }}>
                <p
                  style={{
                    color: "#666",
                    fontSize: "0.875rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <strong>{job.company}</strong> · {job.location}
                </p>

                {job.salary && (
                  <p
                    style={{
                      color: "#2563eb",
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    💰 {job.salary}
                  </p>
                )}

                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                    fontSize: "0.75rem",
                    color: "#666",
                  }}
                >
                  <span
                    style={{
                      padding: "0.25rem 0.5rem",
                      background: "#f3f4f6",
                      borderRadius: "4px",
                    }}
                  >
                    {job.employmentType}
                  </span>
                  {job.experienceRange && (
                    <span
                      style={{
                        padding: "0.25rem 0.5rem",
                        background: "#f3f4f6",
                        borderRadius: "4px",
                      }}
                    >
                      {job.experienceRange}
                    </span>
                  )}
                </div>
              </div>

              <p
                style={{
                  color: "#666",
                  fontSize: "0.875rem",
                  lineHeight: "1.5",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {job.overview}
              </p>

              <div style={{ marginTop: "1rem" }}>
                <span
                  className="btn btn-primary btn-small"
                  style={{ display: "inline-block" }}
                >
                  View Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
