// The whole app runs on this one page. It keeps the interview in React state (no database)
// and switches between four screens: home -> setup -> interview -> report.
"use client";

import { BrainCircuit, X } from "lucide-react";
import { useState } from "react";
import { Home } from "@/components/Home";
import { Interview } from "@/components/Interview";
import { ReportView } from "@/components/ReportView";
import { Setup } from "@/components/Setup";
import { Button, Card, ErrorBox, LoadingCard, focusRing } from "@/components/ui";
import { postJson } from "@/lib/client";
import type { Evaluation, InterviewConfig, Report } from "@/lib/options";

type Stage = "home" | "setup" | "interview" | "report";

export default function App() {
  const [stage, setStage] = useState<Stage>("home");
  const [config, setConfig] = useState<InterviewConfig | null>(null);

  const [questions, setQuestions] = useState<string[]>([]);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState<string | null>(null);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [evaluations, setEvaluations] = useState<(Evaluation | null)[]>([]);

  const [report, setReport] = useState<Report | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  function go(next: Stage) {
    setStage(next);
    window.scrollTo({ top: 0 });
  }

  async function loadQuestions(cfg: InterviewConfig) {
    setQuestionsLoading(true);
    setQuestionsError(null);
    try {
      const data = await postJson<{ questions: string[] }>("/api/questions", cfg);
      setQuestions(data.questions);
      setAnswers(data.questions.map(() => ""));
      setEvaluations(data.questions.map(() => null));
      setIndex(0);
    } catch (err) {
      setQuestionsError(err instanceof Error ? err.message : "Could not load questions.");
    } finally {
      setQuestionsLoading(false);
    }
  }

  function startInterview(cfg: InterviewConfig) {
    setConfig(cfg);
    setQuestions([]);
    setReport(null);
    setReportError(null);
    go("interview");
    loadQuestions(cfg);
  }

  async function loadReport() {
    if (!config) return;
    setReportLoading(true);
    setReportError(null);
    try {
      const items = questions.map((question, i) => ({ question, answer: answers[i], score: evaluations[i]?.score ?? 0 }));
      setReport(await postJson<Report>("/api/report", { role: config.role, level: config.level, items }));
    } catch (err) {
      setReportError(err instanceof Error ? err.message : "Could not create the report.");
    } finally {
      setReportLoading(false);
    }
  }

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      go("report");
      loadReport();
    }
  }

  function exitInterview() {
    const started = answers.some((a) => a.trim()) || evaluations.some(Boolean);
    if (stage === "interview" && started && !window.confirm("Leave this interview? Your answers will be lost.")) return;
    go("home");
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6">
      <header className="flex items-center justify-between py-5">
        <button type="button" onClick={exitInterview} className={`flex items-center gap-2.5 rounded-lg ${focusRing}`} aria-label="InterviewIQ home">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-lg shadow-violet-900/40">
            <BrainCircuit className="size-5" aria-hidden />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Interview<span className="text-violet-300">IQ</span>
          </span>
        </button>
        {stage === "interview" && (
          <Button variant="ghost" onClick={exitInterview} icon={<X className="size-4" aria-hidden />}>
            Exit
          </Button>
        )}
      </header>

      <main className="flex-1 pb-12 pt-4">
        {stage === "home" && <Home onStart={() => go("setup")} />}

        {stage === "setup" && <Setup initial={config} onStart={startInterview} />}

        {stage === "interview" && config && (
          <>
            {questionsLoading && (
              <div className="mx-auto max-w-3xl">
                <LoadingCard text={`Preparing 5 ${config.type} questions for a ${config.level} ${config.role}…`} lines={5} />
              </div>
            )}
            {questionsError && !questionsLoading && (
              <div className="mx-auto max-w-3xl space-y-4">
                <Card>
                  <ErrorBox message={questionsError} onRetry={() => loadQuestions(config)} />
                </Card>
                <Button variant="ghost" onClick={() => go("setup")}>
                  Back to setup
                </Button>
              </div>
            )}
            {questions.length > 0 && !questionsLoading && (
              <Interview
                key={index}
                config={config}
                questions={questions}
                index={index}
                answer={answers[index] ?? ""}
                onAnswerChange={(text) => setAnswers((prev) => prev.map((a, i) => (i === index ? text : a)))}
                evaluation={evaluations[index] ?? null}
                onEvaluated={(e) => setEvaluations((prev) => prev.map((x, i) => (i === index ? e : x)))}
                onNext={next}
              />
            )}
          </>
        )}

        {stage === "report" && config && (
          <ReportView
            config={config}
            questions={questions}
            answers={answers}
            evaluations={evaluations.filter((e): e is Evaluation => e !== null)}
            report={report}
            loading={reportLoading}
            error={reportError}
            onRetry={loadReport}
            onRestart={() => go("setup")}
          />
        )}
      </main>
    </div>
  );
}
