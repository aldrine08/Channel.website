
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
    location: "Nairobi, Kilimani",
    employmentType: "Full-time",
    department: "Business Development",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's business development team.",
    posterImage: "/jobs/business-development.jpeg",
    status: "published",
  },

  {
    id: "chef-cook-001",
    slug: "chef-cook",
    title: "Chef/Cook",
    location: "Nairobi, Rongai",
    employmentType: "Full-time",
    department: "Food Services",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's food services team.",
    posterImage: "/jobs/chef-cook.png",
    status: "published",
  },

  {
    id: "waiter-male-001",
    slug: "waiter-male",
    title: "Waiter (Male)",
    location: "Nairobi, Rongai",
    employmentType: "Full-time",
    department: "Food Services",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's food services team.",
    posterImage: "/jobs/waiter-male.png",
    status: "published",
  },

  {
    id: "admin-cordinator-001",
    slug: "admin-cordinator",
    title: "Admin Cordinator",
    location: "Nairobi, Karen",
    employmentType: "Full-time",
    department: "Administration",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's administration team.",
    posterImage: "/jobs/admin-cordinator.png",
    status: "published",
  },

  {
    id: "interior-business-development-001",
    slug: "interior-business-development",
    title: "Interior Business Development Specialist",
    location: "Nairobi, Kilimani",
    employmentType: "Full-time",
    department: "Business Development",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's business development team.",
    posterImage: "/jobs/interior-business-development.png",
    status: "published",
  },

  {
    id: "legal-officer-001",
    slug: "legal-officer",
    title: "Legal Officer",
    location: "Nairobi, Eastleigh",
    employmentType: "Full-time",
    department: "Legal",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's legal team.",
    posterImage: "/jobs/legal-officer.jpeg",
    status: "published",
  },

  {
    id: "internal-auditor-001",
    slug: "internal-auditor",
    title: "Internal Auditor",
    location: "Nairobi, Karen",
    employmentType: "Full-time",
    department: "Legal",
    closingDate: "2026-12-31",
    summary: "Opportunity to join our client's legal team.",
    posterImage: "/jobs/internal-auditor.png",
    status: "published",
  },


];


export const publishedJobs = jobs.filter(
  (job) =>
    job.status === "published" &&
    job.closingDate >= new Date().toISOString().slice(0, 10)
);
