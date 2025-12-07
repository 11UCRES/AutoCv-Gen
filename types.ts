export interface Experience {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
}

export interface CVData {
  fullName: string;
  title: string;
  contactInfo: {
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    website?: string;
  };
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
}

export const INITIAL_CV_DATA: CVData = {
  fullName: "Your Name",
  title: "Professional Title",
  contactInfo: {
    email: "email@example.com",
    phone: "(555) 123-4567",
    location: "City, Country",
    linkedin: "linkedin.com/in/yourname",
    website: "portfolio.com"
  },
  summary: "A brief professional summary highlighting your key achievements and career goals. This content will be polished by the AI to sound more professional.",
  skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4"],
  experience: [
    {
      company: "Company Name",
      role: "Job Title",
      duration: "2020 - Present",
      highlights: ["Accomplishment 1", "Accomplishment 2", "Accomplishment 3"]
    }
  ],
  education: [
    {
      institution: "University Name",
      degree: "Bachelor of Science",
      year: "2019"
    }
  ]
};