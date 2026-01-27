export interface Job {
  _id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  overview: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experienceRange?: string;
  eligibility: string[];
  responsibilities: string[];
  selectionProcess?: string;
  importantDates?: Record<string, string>;
  applyUrl: string;
  validThrough: string;
  isActive: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
  schema: object;
  createdAt: string;
  updatedAt: string;
}

export interface JobFormData {
  title: string;
  company: string;
  location: string;
  salary?: string;
  overview: string;
  employmentType: string;
  experienceRange?: string;
  eligibility: string[];
  responsibilities: string[];
  selectionProcess?: string;
  importantDates?: Record<string, string>;
  applyUrl: string;
  validThrough: string;
  isActive: boolean;
}
