// Shared wrapper for the three API routes: rate limit, read JSON, validate, handle errors.
import { z } from "zod";
import { AppError } from "./errors";
import { checkRateLimit } from "./rate-limit";

export async function handleJsonRoute<S extends z.ZodType>(
  req: Request,
  requestSchema: S,
  work: (input: z.output<S>) => Promise<unknown>,
): Promise<Response> {
  try {
    checkRateLimit(req);

    const length = Number(req.headers.get("content-length") ?? 0);
    if (length > 30_000) throw new AppError(413, "The request is too large.");

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      throw new AppError(400, "The request must be JSON.");
    }

    const input = requestSchema.safeParse(body);
    if (!input.success) {
      throw new AppError(400, input.error.issues[0]?.message ?? "The request is not valid.");
    }

    return Response.json(await work(input.data));
  } catch (err) {
    if (err instanceof AppError) {
      return Response.json({ error: err.message }, { status: err.status });
    }
    console.error("Unexpected error", err);
    return Response.json({ error: "Something went wrong on the server. Please try again." }, { status: 500 });
  }
}
