// Draft data shapes for the AI Mentor pillar. MOCK for the POC landing page:
// starting point for the API contract (spec 003), not final.

export type PracticeMode = "coach" | "simulation";

export type PracticeScenario = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  mode: PracticeMode;
};
