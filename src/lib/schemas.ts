// Zod schemas: check what the browser sends, and check what Gemini sends back.
import { z } from "zod";
import { LEVELS, MAX_ANSWER_CHARS, MAX_ROLE_CHARS, QUESTION_COUNT, TYPES } from "./options";

// ---------- Requests from the browser ----------
const role = z
  .string({ error: "Choose a job role." })
  .trim()
  .min(1, "Choose a job role.")
  .max(MAX_ROLE_CHARS, `Job role must be at most ${MAX_ROLE_CHARS} characters.`);
const level = z.enum(LEVELS, { error: "Choose a valid level." });
const type = z.enum(TYPES, { error: "Choose a valid interview type." });
const question = z.string().trim().min(1, "Question is missing.").max(600, "Question is too long.");
const answer = z
  .string({ error: "Please type an answer before submitting." })
  .trim()
  .min(1, "Please type an answer before submitting.")
  .max(MAX_ANSWER_CHARS, `Answers can be at most ${MAX_ANSWER_CHARS} characters.`);
const score = z.number().int().min(0).max(10);

export const questionsRequest = z.object({ role, level, type });
export const evaluateRequest = z.object({ role, level, question, answer });
export const reportRequest = z.object({
  role,
  level,
  items: z
    .array(z.object({ question, answer, score }))
    .min(1, "No answers to report on.")
    .max(QUESTION_COUNT),
});

// ---------- Responses from Gemini ----------
// Scores are rounded and kept between 0 and 10, whatever the AI sends.
const aiScore = z
  .number()
  .finite()
  .transform((n) => Math.max(0, Math.min(10, Math.round(n))));
const text = z.string().trim().min(1);
const list = z.array(z.string().trim()).transform((xs) => xs.filter(Boolean));

export const questionsResponse = z.object({
  questions: z
    .array(text)
    .transform((qs) => [...new Set(qs)].slice(0, QUESTION_COUNT))
    .refine((qs) => qs.length === QUESTION_COUNT, "The AI did not return 5 different questions."),
});

export const evaluateResponse = z.object({
  score: aiScore,
  relevance: aiScore,
  accuracy: aiScore,
  clarity: aiScore,
  completeness: aiScore,
  strengths: list,
  weaknesses: list,
  whyScore: text,
  betterAnswer: text,
});

export const reportResponse = z.object({
  summary: text,
  weakAreas: list,
  topics: list.transform((t) => t.slice(0, 3)),
});
