import { Job, JobFormData } from './types';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5050';

// PUBLIC API (no auth)

export async function getJobBySlug(slug: string): Promise<Job | null> {
  try {
    const res = await fetch(`${API_URL}/api/jobs/${slug}`, {
      cache: 'no-store'
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error('Error fetching job:', error);
    return null;
  }
}

export async function getSimilarJobs(slug: string): Promise<Job[]> {
  try {
    const res = await fetch(`${API_URL}/api/jobs/${slug}/similar`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error('Error fetching similar jobs:', error);
    return [];
  }
}

export async function getAllActiveJobs(): Promise<Job[]> {
  try {
    const res = await fetch(`${API_URL}/api/jobs`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
}

// ADMIN API (require password)

export async function getAllJobs(password: string): Promise<Job[]> {
  const res = await fetch(`${API_URL}/api/jobs/admin/all`, {
    headers: {
      'Authorization': `Bearer ${password}`
    }
  });
  
  if (!res.ok) {
    throw new Error('Unauthorized or server error');
  }
  
  return res.json();
}

export async function createJob(data: JobFormData, password: string): Promise<Job> {
  const res = await fetch(`${API_URL}/api/jobs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${password}`
    },
    body: JSON.stringify(data)
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to create job');
  }
  
  return res.json();
}

export async function updateJob(id: string, data: JobFormData, password: string): Promise<Job> {
  const res = await fetch(`${API_URL}/api/jobs/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${password}`
    },
    body: JSON.stringify(data)
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to update job');
  }
  
  return res.json();
}

export async function deleteJob(id: string, password: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/jobs/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${password}`
    }
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to delete job');
  }
}

export async function toggleJobStatus(id: string, password: string): Promise<Job> {
  const res = await fetch(`${API_URL}/api/jobs/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${password}`
    }
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to toggle status');
  }
  
  return res.json();
}
