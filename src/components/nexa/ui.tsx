import { useEffect, type ReactNode } from "react";
import { AlertTriangle, FlaskConical, Info, LoaderCircle, X } from "lucide-react";

import { cn } from "@/lib/utils";

export function DemoBadge({ children = "Demo data", className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-extrabold tracking-[0.08em] text-accent-foreground uppercase", className)}>
      <FlaskConical className="size-3" aria-hidden="true" />
      {children}
    </span>
  );
}

export function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-2 text-[11px] font-extrabold tracking-[0.16em] text-accent-foreground uppercase">{eyebrow}</p>
        <h1 className="font-display text-3xl font-extrabold tracking-[-0.045em] text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function InfoNote({ children, tone = "info", className }: { children: ReactNode; tone?: "info" | "warning" | "emergency"; className?: string }) {
  const Icon = tone === "info" ? Info : AlertTriangle;
  return (
    <div className={cn(
      "flex gap-3 rounded-2xl border p-4 text-sm leading-5",
      tone === "info" && "border-border bg-secondary text-secondary-foreground",
      tone === "warning" && "border-warning bg-warning text-warning-foreground",
      tone === "emergency" && "border-destructive/20 bg-danger-soft text-destructive",
      className,
    )}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function LoadingDots({ label = "Working" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-label={label}>
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="nexa-typing-dot size-1.5 rounded-full bg-current" style={{ animationDelay: `${dot * 140}ms` }} />
      ))}
    </span>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Modal({ title, description, onClose, children, wide = false }: { title: string; description?: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/55 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section role="dialog" aria-modal="true" aria-labelledby="modal-title" className={cn("nexa-animate-rise max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-card p-5 shadow-2xl sm:rounded-3xl sm:p-6", wide ? "sm:max-w-2xl" : "sm:max-w-md")}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="font-display text-xl font-extrabold tracking-[-0.03em]">{title}</h2>
            {description && <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-full bg-secondary p-2 text-secondary-foreground transition-colors hover:bg-accent">
            <X className="size-4" />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export const primaryButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50";
export const secondaryButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-50";
export const tealButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-extrabold text-teal-foreground transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:pointer-events-none disabled:opacity-50";
