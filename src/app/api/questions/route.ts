// POST /api/questions  { role, level, type }  ->  { questions: string[5] }
import { generateJson } from "@/lib/gemini";
import { QUESTIONS_PROMPT, questionsSchema } from "@/lib/prompts";
import { handleJsonRoute } from "@/lib/route-helpers";
import { questionsRequest, questionsResponse } from "@/lib/schemas";

export const maxDuration = 60;

export function POST(req: Request) {
  return handleJsonRoute(req, questionsRequest, ({ role, level, type }) =>
    generateJson({
      instructions: QUESTIONS_PROMPT(type, level, role),
      data: { role, level, type },
      responseSchema: questionsSchema,
      validator: questionsResponse,
      temperature: 0.9,
    }),
  );
}
