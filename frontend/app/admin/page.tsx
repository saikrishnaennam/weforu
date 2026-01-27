"use client";

import { useState, useEffect } from "react";
import { Job, JobFormData } from "@/lib/types";
import { getAllJobs, deleteJob, toggleJobStatus } from "@/lib/api";
import AdminForm from "@/components/AdminForm";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const jobsList = await getAllJobs(password);
      setJobs(jobsList);
      setIsAuthenticated(true);
    } catch (err) {
      setError("Invalid password");
    } finally {
      setLoading(false);
    }
  };

  const loadJobs = async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    try {
      const jobsList = await getAllJobs(password);
      setJobs(jobsList);
    } catch (err) {
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;

    try {
      await deleteJob(id, password);
      await loadJobs();
    } catch (err) {
      setError("Failed to delete job");
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await toggleJobStatus(id, password);
      await loadJobs();
    } catch (err) {
      setError("Failed to toggle status");
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingJob(null);
    loadJobs();
  };

  if (!isAuthenticated) {
    return (
      <div
        className="container"
        style={{ maxWidth: "400px", paddingTop: "4rem" }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
          Admin Login
        </h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%" }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    );
  }

  if (showForm) {
    return (
      <div
        className="container"
        style={{ paddingTop: "2rem", paddingBottom: "4rem" }}
      >
        <div
          style={{
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1>{editingJob ? "Edit Job" : "Create New Job"}</h1>
          <button
            onClick={() => {
              setShowForm(false);
              setEditingJob(null);
            }}
            className="btn btn-secondary"
          >
            ← Back to List
          </button>
        </div>
        <AdminForm
          password={password}
          editingJob={editingJob}
          onSuccess={handleFormSuccess}
        />
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{ paddingTop: "2rem", paddingBottom: "4rem" }}
    >
      <div
        style={{
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <h1>Job Management</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + Create New Job
        </button>
      </div>

      {error && (
        <p className="error" style={{ marginBottom: "1rem" }}>
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : jobs.length === 0 ? (
        <p style={{ textAlign: "center", padding: "3rem", color: "#666" }}>
          No jobs found. Create your first job posting!
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1px solid #e5e7eb",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f9fafb",
                  borderBottom: "2px solid #e5e7eb",
                }}
              >
                <th style={{ padding: "1rem", textAlign: "left" }}>Title</th>
                <th style={{ padding: "1rem", textAlign: "left" }}>Company</th>
                <th style={{ padding: "1rem", textAlign: "left" }}>Location</th>
                <th style={{ padding: "1rem", textAlign: "center" }}>Status</th>
                <th style={{ padding: "1rem", textAlign: "center" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "1rem" }}>{job.title}</td>
                  <td style={{ padding: "1rem" }}>{job.company}</td>
                  <td style={{ padding: "1rem" }}>{job.location}</td>
                  <td style={{ padding: "1rem", textAlign: "center" }}>
                    <button
                      onClick={() => handleToggleStatus(job._id)}
                      style={{
                        padding: "0.25rem 0.75rem",
                        borderRadius: "4px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "0.875rem",
                        background: job.isActive ? "#10b981" : "#9ca3af",
                        color: "white",
                      }}
                    >
                      {job.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td style={{ padding: "1rem", textAlign: "center" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        justifyContent: "center",
                      }}
                    >
                      <a
                        href={`/jobs/${job.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-small"
                      >
                        View
                      </a>
                      <button
                        onClick={() => {
                          setEditingJob(job);
                          setShowForm(true);
                        }}
                        className="btn btn-secondary btn-small"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="btn btn-danger btn-small"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
