import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  CalendarDays,
  Camera,
  FileHeart,
  FolderHeart,
  Home,
  MessageCircleHeart,
  PlaySquare,
  ShieldCheck,
  Siren,
  Stethoscope,
} from "lucide-react";
import type { ReactNode } from "react";

import { NexaLogo, NexaMark } from "@/components/nexa/brand";
import { DemoBadge } from "@/components/nexa/ui";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/", label: "Home", icon: Home },
  { to: "/assistant", label: "AI Assistant", icon: MessageCircleHeart },
  { to: "/reports", label: "Report Intelligence", icon: FileHeart },
  { to: "/mediscan", label: "MediScan AI", icon: Camera },
  { to: "/dermavision", label: "DermaVision", icon: Activity },
  { to: "/doctors", label: "GlobalCare Connect", icon: Stethoscope },
  { to: "/vault", label: "Health Vault", icon: FolderHeart },
  { to: "/demo", label: "Product walkthrough", icon: PlaySquare },
] as const;

const mobileNavigation = [navigation[0], navigation[1], navigation[3], navigation[5], navigation[6]];

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[276px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col overflow-hidden bg-sidebar text-sidebar-foreground lg:flex">
        <div className="absolute -top-20 -right-20 size-56 rounded-full bg-teal/10 blur-3xl" aria-hidden="true" />
        <div className="relative px-6 pt-7 pb-6">
          <Link to="/" aria-label="Nexa MedCare AI home" className="[&_div]:text-sidebar-foreground [&_svg]:text-sidebar-accent-foreground">
            <NexaLogo />
          </Link>
        </div>
        <nav aria-label="Main navigation" className="relative flex-1 space-y-1 overflow-y-auto px-4">
          {navigation.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              aria-current={isActive(pathname, to) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive(pathname, to) && "bg-sidebar-accent text-sidebar-accent-foreground",
              )}
            >
              <Icon className="size-[18px] shrink-0" strokeWidth={isActive(pathname, to) ? 2.4 : 1.8} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="relative space-y-4 p-4">
          <Link to="/emergency" className="flex items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/15 p-3.5 text-sm font-bold text-sidebar-accent-foreground transition-colors hover:bg-destructive/25">
            <span className="rounded-xl bg-destructive p-2 text-destructive-foreground"><Siren className="size-5" /></span>
            Emergency SOS
          </Link>
          <div className="rounded-2xl border border-sidebar-border p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-sidebar-accent-foreground"><ShieldCheck className="size-4 text-teal" /> Honest by design</div>
            <p className="mt-2 text-[11px] leading-5 text-sidebar-foreground/60">Fictional data. No diagnosis. No real bookings or emergency actions.</p>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
            <Link to="/" aria-label="Nexa MedCare AI home" className="lg:hidden"><NexaLogo /></Link>
            <div className="hidden items-center gap-2 text-xs font-semibold text-muted-foreground lg:flex">
              <span className="size-2 rounded-full bg-teal" /> Interactive healthcare prototype
            </div>
            <div className="flex items-center gap-2">
              <DemoBadge className="hidden sm:inline-flex">Prototype</DemoBadge>
              <Link to="/emergency" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-destructive px-3.5 py-2 text-xs font-extrabold text-destructive-foreground shadow-sm transition-transform hover:-translate-y-0.5">
                <Siren className="size-4" /> SOS
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-32 sm:px-6 lg:px-10 lg:pt-8 lg:pb-12">
          {children}
          <footer className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-[11px] leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Nexa MedCare AI is an educational prototype, not a medical device.</p>
            <p>Demo uploads stay in this browser tab and are not sent to a server.</p>
          </footer>
        </main>
      </div>

      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {mobileNavigation.map((item) => {
            if (!item) return null;
            const Icon = item.icon;
            const active = isActive(pathname, item.to);
            return (
              <Link key={item.to} to={item.to} aria-current={active ? "page" : undefined} className={cn("flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[9px] font-bold text-muted-foreground transition-colors", active && "bg-accent text-accent-foreground")}>
                <Icon className="size-5" strokeWidth={active ? 2.5 : 1.8} />
                <span className="max-w-full truncate">{item.label === "AI Assistant" ? "Assistant" : item.label === "MediScan AI" ? "MediScan" : item.label === "GlobalCare Connect" ? "Doctors" : item.label === "Health Vault" ? "Vault" : item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function SplashScreen({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-navy px-6 text-navy-foreground">
      <div className="nexa-hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="nexa-animate-pulse absolute size-80 rounded-full border border-teal/20" aria-hidden="true" />
      <div className="absolute size-56 rounded-full bg-teal/10 blur-2xl" aria-hidden="true" />
      <div className="nexa-animate-rise relative flex flex-col items-center text-center">
        <NexaMark className="size-24 text-sidebar-accent-foreground drop-shadow-2xl" />
        <h1 className="mt-7 font-display text-4xl font-extrabold tracking-[-0.055em]">Nexa <span className="text-teal">MedCare</span> AI</h1>
        <p className="mt-3 text-sm font-medium tracking-wide text-navy-foreground/70">Your Health. Better Understood.</p>
        <div className="mt-10 flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-teal uppercase"><CalendarDays className="size-4" /> Interactive prototype</div>
      </div>
      <button type="button" onClick={onSkip} className="absolute bottom-10 rounded-full border border-navy-foreground/20 px-5 py-2.5 text-xs font-bold text-navy-foreground/80 transition-colors hover:bg-navy-foreground/10">Enter demo</button>
    </div>
  );
}
