// POST /api/evaluate  { role, level, question, answer }  ->  score, four sub-scores, feedback, better answer
import { generateJson } from "@/lib/gemini";
import { EVALUATE_PROMPT, evaluateSchema } from "@/lib/prompts";
import { handleJsonRoute } from "@/lib/route-helpers";
import { evaluateRequest, evaluateResponse } from "@/lib/schemas";

export const maxDuration = 60;

export function POST(req: Request) {
  return handleJsonRoute(req, evaluateRequest, ({ role, level, question, answer }) =>
    generateJson({
      instructions: EVALUATE_PROMPT,
      // The answer is sent as data, separate from the instructions above.
      data: { role, level, question, candidateAnswer: answer },
      responseSchema: evaluateSchema,
      validator: evaluateResponse,
      temperature: 0.2,
    }),
  );
}
