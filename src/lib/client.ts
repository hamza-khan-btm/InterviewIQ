// Browser helper: POST JSON to our own server routes and turn failures into friendly messages.
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      typeof navigator !== "undefined" && !navigator.onLine
        ? "You seem to be offline. Check your internet connection, then press Retry."
        : "Could not reach the server. Check your internet connection, then press Retry.",
    );
  }

  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // fall through with data = null
  }

  if (!res.ok) {
    const message = (data as { error?: unknown } | null)?.error;
    throw new Error(typeof message === "string" ? message : `Request failed (${res.status}). Please try again.`);
  }
  if (data === null) throw new Error("The server sent an empty response. Please try again.");
  return data as T;
}

export function averageScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
}
