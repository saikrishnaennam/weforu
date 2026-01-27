"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Job, JobFormData } from "@/lib/types";
import { createJob, updateJob } from "@/lib/api";

interface AdminFormProps {
  password: string;
  editingJob: Job | null;
  onSuccess: () => void;
}

type ArrayFieldKey = "eligibility" | "responsibilities";

const INITIAL_FORM_STATE: JobFormData = {
  title: "",
  company: "",
  location: "",
  salary: "",
  overview: "",
  employmentType: "Full-time",
  experienceRange: "",
  eligibility: [""],
  responsibilities: [""],
  selectionProcess: "",
  importantDates: {},
  applyUrl: "",
  validThrough: "",
  isActive: true,
};

const EMPLOYMENT_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
] as const;

const REQUIRED_FIELDS: (keyof JobFormData)[] = [
  "title",
  "company",
  "location",
  "overview",
  "applyUrl",
  "validThrough",
];

export default function AdminForm({
  password,
  editingJob,
  onSuccess,
}: AdminFormProps) {
  const [formData, setFormData] = useState<JobFormData>(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!editingJob) return;

    setFormData({
      title: editingJob.title,
      company: editingJob.company,
      location: editingJob.location,
      salary: editingJob.salary || "",
      overview: editingJob.overview,
      employmentType: editingJob.employmentType,
      experienceRange: editingJob.experienceRange || "",
      eligibility:
        editingJob.eligibility.length > 0 ? editingJob.eligibility : [""],
      responsibilities:
        editingJob.responsibilities.length > 0
          ? editingJob.responsibilities
          : [""],
      selectionProcess: editingJob.selectionProcess || "",
      importantDates: editingJob.importantDates || {},
      applyUrl: editingJob.applyUrl,
      validThrough: editingJob.validThrough.split("T")[0],
      isActive: editingJob.isActive,
    });
  }, [editingJob]);

  const validateForm = useCallback((): string | null => {
    for (const field of REQUIRED_FIELDS) {
      if (!formData[field]) {
        return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
      }
    }
    return null;
  }, [formData]);

  const prepareFormData = useCallback(
    (): JobFormData => ({
      ...formData,
      eligibility: formData.eligibility.filter((item) => item.trim()),
      responsibilities: formData.responsibilities.filter((item) => item.trim()),
    }),
    [formData],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setSuccess("");

      const validationError = validateForm();
      if (validationError) {
        setError(validationError);
        return;
      }

      setLoading(true);

      try {
        const cleanedData = prepareFormData();

        if (editingJob) {
          await updateJob(editingJob._id, cleanedData, password);
          setSuccess("Job updated successfully!");
        } else {
          await createJob(cleanedData, password);
          setSuccess("Job created successfully!");
        }

        setTimeout(onSuccess, 1000);
      } catch (err: any) {
        setError(err.message || "Failed to save job");
      } finally {
        setLoading(false);
      }
    },
    [editingJob, password, onSuccess, validateForm, prepareFormData],
  );

  const handleArrayAdd = useCallback((field: ArrayFieldKey) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  }, []);

  const handleArrayRemove = useCallback(
    (field: ArrayFieldKey, index: number) => {
      setFormData((prev) => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index),
      }));
    },
    [],
  );

  const handleArrayUpdate = useCallback(
    (field: ArrayFieldKey, index: number, value: string) => {
      setFormData((prev) => {
        const updated = [...prev[field]];
        updated[index] = value;
        return { ...prev, [field]: updated };
      });
    },
    [],
  );

  const handleFieldChange = useCallback(
    <K extends keyof JobFormData>(field: K, value: JobFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="form-grid">
        <div className="form-section">
          <h3>Basic Information</h3>

          <div className="form-group">
            <label htmlFor="title">Job Title *</label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => handleFieldChange("title", e.target.value)}
              required
              placeholder="e.g., Senior Software Engineer"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Company *</label>
              <input
                type="text"
                id="company"
                value={formData.company}
                onChange={(e) => handleFieldChange("company", e.target.value)}
                required
                placeholder="e.g., Google"
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                value={formData.location}
                onChange={(e) => handleFieldChange("location", e.target.value)}
                required
                placeholder="e.g., Bangalore"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="salary">Salary / CTC</label>
              <input
                type="text"
                id="salary"
                value={formData.salary}
                onChange={(e) => handleFieldChange("salary", e.target.value)}
                placeholder="e.g., ₹12-18 LPA"
              />
            </div>

            <div className="form-group">
              <label htmlFor="experienceRange">Experience</label>
              <input
                type="text"
                id="experienceRange"
                value={formData.experienceRange}
                onChange={(e) =>
                  handleFieldChange("experienceRange", e.target.value)
                }
                placeholder="e.g., 3-5 years"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="employmentType">Employment Type *</label>
              <select
                id="employmentType"
                value={formData.employmentType}
                onChange={(e) =>
                  handleFieldChange("employmentType", e.target.value)
                }
                required
              >
                {EMPLOYMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="validThrough">Valid Until *</label>
              <input
                type="date"
                id="validThrough"
                value={formData.validThrough}
                onChange={(e) =>
                  handleFieldChange("validThrough", e.target.value)
                }
                required
                min={minDate}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Job Description</h3>

          <div className="form-group">
            <label htmlFor="overview">Overview *</label>
            <textarea
              id="overview"
              value={formData.overview}
              onChange={(e) => handleFieldChange("overview", e.target.value)}
              required
              rows={4}
              placeholder="Brief description of the role and responsibilities..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="selectionProcess">Selection Process</label>
            <textarea
              id="selectionProcess"
              value={formData.selectionProcess}
              onChange={(e) =>
                handleFieldChange("selectionProcess", e.target.value)
              }
              rows={3}
              placeholder="e.g., Online Test → Technical Interview → HR Round"
            />
          </div>

          <div className="form-group">
            <label htmlFor="applyUrl">Application URL *</label>
            <input
              type="url"
              id="applyUrl"
              value={formData.applyUrl}
              onChange={(e) => handleFieldChange("applyUrl", e.target.value)}
              required
              placeholder="https://company.com/apply"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Requirements</h3>

          <div className="form-group">
            <label>Eligibility Criteria</label>
            <div className="array-input-group">
              {formData.eligibility.map((item, index) => (
                <div key={index} className="array-input-row">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) =>
                      handleArrayUpdate("eligibility", index, e.target.value)
                    }
                    placeholder={`Criterion ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayRemove("eligibility", index)}
                    className="btn-icon btn-danger"
                    disabled={formData.eligibility.length === 1}
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd("eligibility")}
                className="btn btn-secondary btn-small"
              >
                + Add Criterion
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Job Responsibilities</label>
            <div className="array-input-group">
              {formData.responsibilities.map((item, index) => (
                <div key={index} className="array-input-row">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) =>
                      handleArrayUpdate(
                        "responsibilities",
                        index,
                        e.target.value,
                      )
                    }
                    placeholder={`Responsibility ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleArrayRemove("responsibilities", index)}
                    className="btn-icon btn-danger"
                    disabled={formData.responsibilities.length === 1}
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleArrayAdd("responsibilities")}
                className="btn btn-secondary btn-small"
              >
                + Add Responsibility
              </button>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Settings</h3>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) =>
                  handleFieldChange("isActive", e.target.checked)
                }
              />
              <span>Active (Publish immediately)</span>
            </label>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : editingJob ? "Update Job" : "Create Job"}
        </button>
      </div>

      <style jsx>{`
        .admin-form {
          max-width: 900px;
          margin: 0 auto;
        }

        .alert {
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.875rem;
        }

        .alert-error {
          background: #fee;
          color: #c33;
          border: 1px solid #fcc;
        }

        .alert-success {
          background: #efe;
          color: #3c3;
          border: 1px solid #cfc;
        }

        .form-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .form-section {
          background: #f9fafb;
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
        }

        .form-section h3 {
          margin: 0 0 1.25rem 0;
          font-size: 1.125rem;
          color: #1a1a1a;
          font-weight: 600;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }

        .array-input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .array-input-row {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .array-input-row input {
          flex: 1;
        }

        .btn-icon {
          width: 36px;
          height: 36px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1.125rem;
          transition: all 0.2s;
        }

        .btn-icon:hover:not(:disabled) {
          transform: scale(1.05);
        }

        .btn-icon:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          font-weight: 500;
        }

        .checkbox-label input[type="checkbox"] {
          width: 20px;
          height: 20px;
          cursor: pointer;
        }

        .form-actions {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 2px solid #e5e7eb;
        }

        .form-actions button {
          min-width: 180px;
        }
      `}</style>
    </form>
  );
}
