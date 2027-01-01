// Setup screen: choose the job role, level and interview type as selectable cards.
"use client";

import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Code2,
  Globe,
  MonitorSmartphone,
  Network,
  Palette,
  PlusCircle,
  Server,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { LEVELS, MAX_ROLE_CHARS, ROLES, TYPES, type InterviewConfig, type InterviewType, type Level } from "@/lib/options";
import { Button, Card } from "./ui";

const roleIcons: Record<string, LucideIcon> = {
  "Software Engineer": Code2,
  "Web Developer": Globe,
  "Frontend Developer": MonitorSmartphone,
  "Backend Developer": Server,
  "Data Analyst": BarChart3,
  "UI/UX Designer": Palette,
  "Network Engineer": Network,
  Custom: PlusCircle,
};

const levelHints: Record<Level, string> = {
  Beginner: "Student or fresh graduate",
  Intermediate: "1 to 3 years of experience",
  Experienced: "3+ years, senior level",
};

const typeHints: Record<InterviewType, string> = {
  Technical: "Skills and knowledge for the role",
  HR: "Motivation, goals and fit",
  Behavioural: "Past situations and how you acted",
};

function OptionCard({
  name,
  value,
  checked,
  onSelect,
  title,
  hint,
  icon: Icon,
}: {
  name: string;
  value: string;
  checked: boolean;
  onSelect: (v: string) => void;
  title: string;
  hint?: string;
  icon?: LucideIcon;
}) {
  return (
    <label className="block cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} className="peer sr-only" />
      <div className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-white/25 hover:bg-white/[0.06] peer-checked:border-violet-400 peer-checked:bg-violet-500/15 peer-checked:shadow-lg peer-checked:shadow-violet-900/30 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-300">
        {Icon && (
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-violet-200">
            <Icon className="size-4.5" aria-hidden />
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{title}</span>
          {hint && <span className="block text-xs text-slate-400">{hint}</span>}
        </span>
      </div>
    </label>
  );
}

export function Setup({ initial, onStart }: { initial: InterviewConfig | null; onStart: (config: InterviewConfig) => void }) {
  const initialIsPreset = initial ? (ROLES as readonly string[]).includes(initial.role) : true;
  const [roleChoice, setRoleChoice] = useState<string | null>(initial ? (initialIsPreset ? initial.role : "Custom") : null);
  const [customRole, setCustomRole] = useState(initial && !initialIsPreset ? initial.role : "");
  const [level, setLevel] = useState<Level>(initial?.level ?? "Beginner");
  const [type, setType] = useState<InterviewType>(initial?.type ?? "Technical");
  const [error, setError] = useState<string | null>(null);

  function start() {
    if (!roleChoice) return setError("Please choose a job role.");
    const role = roleChoice === "Custom" ? customRole.trim() : roleChoice;
    if (!role) return setError("Please type your custom job role.");
    setError(null);
    onStart({ role, level, type });
  }

  return (
    <div className="animate-rise mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Set up your interview</h1>
        <p className="mt-1 text-slate-400">Choose what you want to practise. You will get 5 questions.</p>
      </div>

      <Card>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-slate-200">1. Job role</legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[...ROLES, "Custom"].map((r) => (
              <OptionCard
                key={r}
                name="role"
                value={r}
                title={r === "Custom" ? "Custom role" : r}
                hint={r === "Custom" ? "Type your own job role" : undefined}
                icon={roleIcons[r] ?? Briefcase}
                checked={roleChoice === r}
                onSelect={(v) => {
                  setRoleChoice(v);
                  setError(null);
                }}
              />
            ))}
          </div>
          {roleChoice === "Custom" && (
            <div className="mt-3">
              <label htmlFor="custom-role" className="mb-1.5 block text-xs text-slate-300">
                Your job role
              </label>
              <input
                id="custom-role"
                autoFocus
                value={customRole}
                maxLength={MAX_ROLE_CHARS}
                onChange={(e) => {
                  setCustomRole(e.target.value);
                  setError(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && start()}
                placeholder="e.g. Cyber Security Analyst"
                className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40"
              />
            </div>
          )}
        </fieldset>
      </Card>

      <Card>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-slate-200">2. Experience level</legend>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {LEVELS.map((l) => (
              <OptionCard key={l} name="level" value={l} title={l} hint={levelHints[l]} checked={level === l} onSelect={(v) => setLevel(v as Level)} />
            ))}
          </div>
        </fieldset>
      </Card>

      <Card>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-slate-200">3. Interview type</legend>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {TYPES.map((t) => (
              <OptionCard key={t} name="type" value={t} title={t} hint={typeHints[t]} checked={type === t} onSelect={(v) => setType(v as InterviewType)} />
            ))}
          </div>
        </fieldset>
      </Card>

      {error && (
        <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </p>
      )}

      <div className="flex justify-end">
        <Button onClick={start} className="w-full px-7 sm:w-auto" icon={<ArrowRight className="size-4" aria-hidden />}>
          Start Interview
        </Button>
      </div>
    </div>
  );
}
