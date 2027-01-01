// Interview screen: one question at a time, answer box, submit, then feedback.
"use client";

import { ArrowRight, FileBarChart, Send } from "lucide-react";
import { useState } from "react";
import { postJson } from "@/lib/client";
import { MAX_ANSWER_CHARS, type Evaluation, type InterviewConfig } from "@/lib/options";
import { Feedback } from "./Feedback";
import { Button, Card, Disclaimer, ErrorBox, LoadingCard } from "./ui";

type Props = {
  config: InterviewConfig;
  questions: string[];
  index: number;
  answer: string;
  onAnswerChange: (text: string) => void;
  evaluation: Evaluation | null;
  onEvaluated: (e: Evaluation) => void;
  onNext: () => void;
};

export function Interview({ config, questions, index, answer, onAnswerChange, evaluation, onEvaluated, onNext }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emptyWarning, setEmptyWarning] = useState(false);

  const total = questions.length;
  const isLast = index === total - 1;
  const question = questions[index];
  const locked = submitting || evaluation !== null;

  async function submit() {
    if (submitting) return;
    if (answer.trim().length === 0) {
      setEmptyWarning(true);
      return;
    }
    setEmptyWarning(false);
    setError(null);
    setSubmitting(true);
    try {
      const result = await postJson<Evaluation>("/api/evaluate", {
        role: config.role,
        level: config.level,
        question,
        answer,
      });
      onEvaluated(result);
    } catch (err) {
      // The typed answer stays in the box, so the user can press Retry.
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = ((index + (evaluation ? 1 : 0)) / total) * 100;

  return (
    <div className="animate-rise mx-auto max-w-3xl space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-200">
            Question {index + 1} of {total}
          </span>
          <span className="truncate pl-4 text-slate-400">
            {config.role} · {config.level} · {config.type}
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Interview progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + (evaluation ? 1 : 0)}
        >
          <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <Card className="space-y-5">
        <h1 className="text-lg font-semibold leading-relaxed sm:text-xl">{question}</h1>

        <div>
          <label htmlFor="answer" className="mb-1.5 block text-xs font-medium text-slate-300">
            Your answer
          </label>
          <textarea
            id="answer"
            value={answer}
            readOnly={locked}
            maxLength={MAX_ANSWER_CHARS}
            onChange={(e) => {
              onAnswerChange(e.target.value);
              if (emptyWarning) setEmptyWarning(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
            }}
            rows={8}
            placeholder="Type your answer as you would say it in the interview…"
            aria-describedby="answer-help"
            className={`w-full resize-y rounded-xl border bg-black/20 px-4 py-3 text-sm leading-relaxed placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-400/40 ${
              emptyWarning ? "border-rose-400" : "border-white/15 focus:border-violet-400"
            } ${locked ? "opacity-70" : ""}`}
          />
          <div id="answer-help" className="mt-1.5 flex items-center justify-between text-xs">
            <span className="text-rose-300" role={emptyWarning ? "alert" : undefined}>
              {emptyWarning ? "Please type an answer before submitting." : ""}
            </span>
            <span className={`tabular-nums ${answer.length >= MAX_ANSWER_CHARS ? "text-amber-300" : "text-slate-400"}`}>
              {answer.length} / {MAX_ANSWER_CHARS}
            </span>
          </div>
        </div>

        {error && <ErrorBox message={error} onRetry={submit} retrying={submitting} />}

        {!evaluation && (
          <div className="flex justify-end">
            <Button onClick={submit} loading={submitting} className="w-full sm:w-auto" icon={<Send className="size-4" aria-hidden />}>
              {submitting ? "Checking your answer…" : "Submit Answer"}
            </Button>
          </div>
        )}
      </Card>

      {submitting && <LoadingCard text="The AI coach is reading your answer…" lines={5} />}

      {evaluation && (
        <>
          <Feedback evaluation={evaluation} />
          <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <Disclaimer />
            <Button
              onClick={onNext}
              className="sm:w-auto"
              icon={isLast ? <FileBarChart className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
            >
              {isLast ? "See Final Report" : "Next Question"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
