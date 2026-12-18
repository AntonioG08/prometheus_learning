// Draft data shapes for the courses pillar. MOCK for the POC landing page:
// they are the starting point for the API contract (spec 002), not final.

export type Course = {
  id: string;
  title: string;
  providerName: string;
  hours: number;
  level: string;
  progress: number; // 0 to 100
  coverUrl: string;
};

export type Provider = {
  id: string;
  name: string;
  tagline: string;
  logoUrl: string;
  courses: Course[];
};
