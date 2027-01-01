// Shared choices and limits, used by both the screens and the server routes.
export const ROLES = [
  "Software Engineer",
  "Web Developer",
  "Frontend Developer",
  "Backend Developer",
  "Data Analyst",
  "UI/UX Designer",
  "Network Engineer",
] as const;

export const LEVELS = ["Beginner", "Intermediate", "Experienced"] as const;
export const TYPES = ["Technical", "HR", "Behavioural"] as const;

export type Level = (typeof LEVELS)[number];
export type InterviewType = (typeof TYPES)[number];

export const QUESTION_COUNT = 5;
export const MAX_ANSWER_CHARS = 2000;
export const MAX_ROLE_CHARS = 60;

export type InterviewConfig = { role: string; level: Level; type: InterviewType };

export type Evaluation = {
  score: number;
  relevance: number;
  accuracy: number;
  clarity: number;
  completeness: number;
  strengths: string[];
  weaknesses: string[];
  whyScore: string;
  betterAnswer: string;
};

export type Report = { summary: string; weakAreas: string[]; topics: string[] };
