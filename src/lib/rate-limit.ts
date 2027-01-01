// Simple in-memory rate limit: each visitor (by IP) gets a fixed number of AI calls per window.
// Good enough for a student project; on Vercel each server instance keeps its own count.
import { AppError } from "./errors";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 40; // one interview uses 7 calls (1 + 5 + 1)

const hits = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
  const now = Date.now();

  if (hits.size > 5000) {
    for (const [key, v] of hits) if (v.resetAt < now) hits.delete(key);
  }

  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    const minutes = Math.ceil((entry.resetAt - now) / 60000);
    throw new AppError(429, `Too many requests. Please wait about ${minutes} minute(s) and try again.`);
  }
}
