// POST /api/report  { role, level, items: [{question, answer, score}] }  ->  { summary, weakAreas[], topics[] }
// The average score is worked out in code (in the browser), not by the AI.
import { generateJson } from "@/lib/gemini";
import { REPORT_PROMPT, reportSchema } from "@/lib/prompts";
import { handleJsonRoute } from "@/lib/route-helpers";
import { reportRequest, reportResponse } from "@/lib/schemas";

export const maxDuration = 60;

export function POST(req: Request) {
  return handleJsonRoute(req, reportRequest, ({ role, level, items }) =>
    generateJson({
      instructions: REPORT_PROMPT,
      data: { role, level, interview: items },
      responseSchema: reportSchema,
      validator: reportResponse,
      temperature: 0.3,
    }),
  );
}
