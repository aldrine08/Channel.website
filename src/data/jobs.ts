
export type Job = {
  id: string;
  slug: string;
  title: string;
  location: string;
  employmentType: string;
  department: string;
  closingDate: string;
  summary: string;
  posterImage: string;
  status: "published" | "draft" | "closed";
};

export const jobs: Job[] = [
  {
    id: "university-admin-001",
    slug: "university-administrator",
    title: "University Administrator",
    location: "Nairobi, Rongai",
    employmentType: "Full-time",
    department: "Administration",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's administration team.",
    posterImage: "/jobs/university-admin.jpeg",
    status: "published",
  },

  {
    id: "business-development-001",
    slug: "business-development-manager",
    title: "Business Development Manager",
    location: "Nairobi, Rongai",
    employmentType: "Full-time",
    department: "Business Development",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's business development team.",
    posterImage: "/jobs/business-development.jpeg",
    status: "published",
  },
];

export const publishedJobs = jobs.filter(
  (job) =>
    job.status === "published" &&
    job.closingDate >= new Date().toISOString().slice(0, 10)
);
