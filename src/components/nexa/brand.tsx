import { cn } from "@/lib/utils";

export function NexaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("size-10", className)}
    >
      <rect width="48" height="48" rx="15" fill="currentColor" />
      <path
        d="M12 29.5V18.5L24 31V17l12 12"
        stroke="var(--teal)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 24h6l2.5-5 4 11 3-6h5l2.5-4 3 4h6"
        stroke="var(--navy-foreground)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      />
    </svg>
  );
}

export function NexaLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <NexaMark className="shrink-0 text-primary" />
      {!compact && (
        <div className="min-w-0">
          <div className="truncate font-display text-[17px] font-extrabold tracking-[-0.035em] text-foreground">
            Nexa <span className="text-teal">MedCare</span> AI
          </div>
          <div className="mt-0.5 text-[9px] font-bold tracking-[0.13em] text-muted-foreground uppercase">
            Your health. Better understood.
          </div>
        </div>
      )}
    </div>
  );
}
