// Feedback card shown after each answer: score ring, four criteria bars, strengths, weaknesses,
// "Why is my score this?" and the better answer.
"use client";

import { ChevronDown, Lightbulb } from "lucide-react";
import { useState } from "react";
import type { Evaluation } from "@/lib/options";
import { BulletList, Button, Card, ScoreBar, ScoreRing } from "./ui";

export function Feedback({ evaluation }: { evaluation: Evaluation }) {
  const [showBetter, setShowBetter] = useState(false);
  const e = evaluation;
  return (
    <Card className="animate-rise space-y-6">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <ScoreRing score={e.score} />
        <div className="w-full flex-1 space-y-3">
          <ScoreBar label="Relevance" value={e.relevance} />
          <ScoreBar label="Accuracy" value={e.accuracy} />
          <ScoreBar label="Clarity" value={e.clarity} />
          <ScoreBar label="Completeness" value={e.completeness} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-4">
          <h3 className="mb-2 text-sm font-semibold text-emerald-200">Strengths</h3>
          <BulletList items={e.strengths} tone="good" />
        </div>
        <div className="rounded-xl border border-rose-400/20 bg-rose-500/5 p-4">
          <h3 className="mb-2 text-sm font-semibold text-rose-200">Weaknesses</h3>
          <BulletList items={e.weaknesses} tone="bad" />
        </div>
      </div>

      <details className="group rounded-xl border border-white/10 bg-white/[0.03]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl p-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 [&::-webkit-details-marker]:hidden">
          Why is my score this?
          <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden />
        </summary>
        <p className="px-4 pb-4 text-sm leading-relaxed text-slate-300">{e.whyScore}</p>
      </details>

      {showBetter ? (
        <div className="animate-rise rounded-xl border border-violet-400/30 bg-violet-500/10 p-4">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-200">
            <Lightbulb className="size-4" aria-hidden /> A better answer
          </h3>
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-100">{e.betterAnswer}</p>
          {e.betterAnswer.includes("[") && (
            <p className="mt-3 text-xs text-slate-400">Replace anything in [brackets] with your own real details.</p>
          )}
        </div>
      ) : (
        <Button variant="secondary" onClick={() => setShowBetter(true)} icon={<Lightbulb className="size-4" aria-hidden />}>
          Show Better Answer
        </Button>
      )}
    </Card>
  );
}
