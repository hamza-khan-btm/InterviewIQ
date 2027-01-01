// Final report: average (worked out in code), score per question, AI summary, weak areas, topics, full review.
"use client";

import { BookOpen, ChevronDown, RotateCcw, TriangleAlert } from "lucide-react";
import { averageScore } from "@/lib/client";
import type { Evaluation, InterviewConfig, Report } from "@/lib/options";
import { BulletList, Button, Card, Disclaimer, ErrorBox, LoadingCard, ScoreRing, scoreColor } from "./ui";

type Props = {
  config: InterviewConfig;
  questions: string[];
  answers: string[];
  evaluations: Evaluation[];
  report: Report | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onRestart: () => void;
};

export function ReportView({ config, questions, answers, evaluations, report, loading, error, onRetry, onRestart }: Props) {
  const scores = evaluations.map((e) => e.score);
  const average = averageScore(scores);

  return (
    <div className="animate-rise mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Your interview report</h1>
        <p className="mt-1 text-slate-400">
          {config.role} · {config.level} · {config.type}
        </p>
      </div>

      <Card>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="flex flex-col items-center gap-2">
            <ScoreRing score={average} size={150} label="Average score" />
            <span className="text-xs font-medium text-slate-400">Average score</span>
          </div>
          <div className="w-full flex-1">
            <h2 className="mb-3 text-sm font-semibold text-slate-200">Score for each question</h2>
            <ul className="space-y-2.5">
              {scores.map((s, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span className="w-7 shrink-0 text-slate-400">Q{i + 1}</span>
                  <div className="h-5 flex-1 overflow-hidden rounded-md bg-white/10">
                    <div
                      className={`h-full origin-left rounded-md bg-gradient-to-r ${scoreColor(s).bar}`}
                      style={{ width: `${Math.max(s, 0.3) * 10}%`, animation: `grow 700ms ${i * 80}ms ease-out both` }}
                    />
                  </div>
                  <span className={`w-10 shrink-0 text-right font-semibold tabular-nums ${scoreColor(s).text}`}>{s}/10</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {loading && <LoadingCard text="Writing your final report…" lines={4} />}
      {error && <ErrorBox message={error} onRetry={onRetry} retrying={loading} />}

      {report && (
        <>
          <Card className="animate-rise">
            <h2 className="mb-2 text-sm font-semibold text-slate-200">Summary</h2>
            <p className="text-sm leading-relaxed text-slate-300">{report.summary}</p>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="animate-rise !p-5">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-rose-200">
                <TriangleAlert className="size-4" aria-hidden /> Weak areas
              </h2>
              <BulletList items={report.weakAreas} tone="bad" />
            </Card>
            <Card className="animate-rise !p-5">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet-200">
                <BookOpen className="size-4" aria-hidden /> Topics to practise
              </h2>
              <ol className="space-y-2">
                {report.topics.map((t, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-slate-200">
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-500/30 text-xs font-bold">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </>
      )}

      <Card className="!p-5">
        <h2 className="mb-3 text-sm font-semibold text-slate-200">Review your answers</h2>
        <div className="space-y-2">
          {questions.map((q, i) => (
            <details key={i} className="group rounded-xl border border-white/10 bg-white/[0.03]">
              <summary className="flex cursor-pointer list-none items-start gap-3 rounded-xl p-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 [&::-webkit-details-marker]:hidden">
                <span className={`shrink-0 font-semibold tabular-nums ${scoreColor(evaluations[i]?.score ?? 0).text}`}>{evaluations[i]?.score ?? "–"}/10</span>
                <span className="flex-1 text-slate-200">{q}</span>
                <ChevronDown className="mt-0.5 size-4 shrink-0 transition group-open:rotate-180" aria-hidden />
              </summary>
              <div className="space-y-3 px-4 pb-4 text-sm">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Your answer</p>
                  <p className="whitespace-pre-line text-slate-300">{answers[i]}</p>
                </div>
                {evaluations[i] && (
                  <>
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Why this score</p>
                      <p className="text-slate-300">{evaluations[i].whyScore}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-violet-300">Better answer</p>
                      <p className="whitespace-pre-line text-slate-200">{evaluations[i].betterAnswer}</p>
                    </div>
                  </>
                )}
              </div>
            </details>
          ))}
        </div>
      </Card>

      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <Disclaimer />
        <Button onClick={onRestart} icon={<RotateCcw className="size-4" aria-hidden />}>
          Start New Interview
        </Button>
      </div>
    </div>
  );
}
