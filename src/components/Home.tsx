// Home screen: headline, what the app does, and how it works.
import { ArrowRight, FileBarChart, MessageSquareText, Sparkles, Target } from "lucide-react";
import { Button, Card, Disclaimer } from "./ui";

const features = [
  { icon: Target, title: "Role-based questions", text: "Five fresh questions for your job role, level and interview type." },
  { icon: MessageSquareText, title: "Instant feedback", text: "A score out of 10, strengths, weaknesses and a better sample answer." },
  { icon: FileBarChart, title: "Final report", text: "Your average score, weak areas and three topics to practise next." },
];

const steps = [
  { title: "Choose", text: "Pick a job role, your level and the interview type." },
  { title: "Answer", text: "Type your answer to each of the five questions." },
  { title: "Improve", text: "Read the feedback, see a better answer, then check your report." },
];

export function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="space-y-16 sm:space-y-24">
      <section className="animate-rise pt-6 text-center sm:pt-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
          <Sparkles className="size-3.5" aria-hidden /> AI interview practice coach
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Prepare Smarter.{" "}
          <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
            Interview Better.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          InterviewIQ asks you real interview questions for your chosen role, scores your answers and shows you exactly how to
          improve them.
        </p>
        <Button onClick={onStart} className="mt-8 px-7 py-3 text-base" icon={<ArrowRight className="size-5" aria-hidden />}>
          Start Practising
        </Button>
      </section>

      <section aria-labelledby="features" className="grid gap-4 sm:grid-cols-3">
        <h2 id="features" className="sr-only">
          Features
        </h2>
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="!p-6">
            <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-indigo-500/30 text-violet-200">
              <Icon className="size-5" aria-hidden />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
          </Card>
        ))}
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="text-center text-2xl font-bold sm:text-3xl">
          How it works
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 text-sm font-bold">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="flex flex-col items-center gap-2 border-t border-white/10 pt-8 pb-2 text-center text-xs text-slate-500">
        <Disclaimer />
        <p>InterviewIQ · AI Final Project · Built with Next.js and Google Gemini</p>
      </footer>
    </div>
  );
}
