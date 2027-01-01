// Small building blocks shared by every screen.
import { AlertTriangle, Info, Loader2, RotateCcw } from "lucide-react";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b1a]";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({ variant = "primary", loading, icon, children, className = "", disabled, ...rest }: ButtonProps) {
  const styles = {
    primary:
      "bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-900/40 hover:from-violet-400 hover:to-indigo-400",
    secondary: "border border-white/15 bg-white/5 text-white hover:bg-white/10",
    ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  }[variant];
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${focusRing} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/20 backdrop-blur-md sm:p-7 ${className}`}>
      {children}
    </div>
  );
}

export function ErrorBox({ message, onRetry, retrying }: { message: string; onRetry?: () => void; retrying?: boolean }) {
  return (
    <div role="alert" className="flex flex-col gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 sm:flex-row sm:items-center">
      <AlertTriangle className="size-5 shrink-0 text-rose-300" aria-hidden />
      <p className="flex-1 text-sm text-rose-100">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} loading={retrying} icon={<RotateCcw className="size-4" aria-hidden />}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function LoadingCard({ text, lines = 4 }: { text: string; lines?: number }) {
  return (
    <Card>
      <div role="status" aria-live="polite" className="space-y-4">
        <div className="flex items-center gap-3 text-sm text-violet-200">
          <Loader2 className="size-4 animate-spin" aria-hidden />
          {text}
        </div>
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="h-4 animate-pulse rounded bg-white/10" style={{ width: `${95 - i * 12}%` }} />
        ))}
      </div>
    </Card>
  );
}

export function scoreColor(score: number) {
  if (score >= 8) return { text: "text-emerald-300", stroke: "#6ee7b7", bar: "from-emerald-400 to-teal-400" };
  if (score >= 5) return { text: "text-amber-300", stroke: "#fcd34d", bar: "from-amber-400 to-orange-400" };
  return { text: "text-rose-300", stroke: "#fda4af", bar: "from-rose-400 to-pink-500" };
}

export function ScoreRing({ score, size = 132, label = "Score" }: { score: number; size?: number; label?: string }) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const full = 2 * Math.PI * r;
  const target = full * (1 - Math.max(0, Math.min(10, score)) / 10);
  const color = scoreColor(score);
  const ringStyle = { "--ring-full": full, "--ring-target": target } as CSSProperties;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${score} out of 10`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color.stroke}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={full}
          strokeDashoffset={target}
          style={{ ...ringStyle, animation: "ring-fill 900ms ease-out both" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold tabular-nums ${color.text}`}>{score}</span>
        <span className="text-xs text-slate-400">out of 10</span>
      </div>
    </div>
  );
}

export function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-slate-300">{label}</span>
        <span className="tabular-nums text-slate-400">{value}/10</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full origin-left rounded-full bg-gradient-to-r ${scoreColor(value).bar}`}
          style={{ width: `${value * 10}%`, animation: "grow 700ms ease-out both" }}
        />
      </div>
    </div>
  );
}

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-xs text-slate-400 ${className}`}>
      <Info className="mt-px size-3.5 shrink-0" aria-hidden />
      AI scores are estimates and do not guarantee interview success.
    </p>
  );
}

export function BulletList({ items, tone }: { items: string[]; tone: "good" | "bad" | "neutral" }) {
  const dot = { good: "bg-emerald-400", bad: "bg-rose-400", neutral: "bg-violet-400" }[tone];
  if (items.length === 0) return <p className="text-sm text-slate-400">None noted.</p>;
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
          <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export { focusRing };
