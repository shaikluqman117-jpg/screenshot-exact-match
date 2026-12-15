import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileHeart,
  FolderHeart,
  HeartPulse,
  MessageCircleHeart,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Upload,
} from "lucide-react";

import { SplashScreen } from "@/components/nexa/app-shell";
import { DemoBadge } from "@/components/nexa/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexa MedCare AI — Health, better understood" },
      { name: "description", content: "Explore an interactive healthcare dashboard with a demo assistant, report scanner, medicine information and more." },
      { property: "og:title", content: "Nexa MedCare AI — Health, better understood" },
      { property: "og:description", content: "A working, mobile-first healthcare technology demonstration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const features = [
  { to: "/reports", icon: FileHeart, title: "Medical Report Scanner", description: "Turn sample lab values into clear, visual explanations.", label: "Sample report included" },
  { to: "/mediscan", icon: Camera, title: "MediScan AI", description: "Explore medicine packaging without guessing unknown products.", label: "Camera & barcode" },
  { to: "/dermavision", icon: Activity, title: "DermaVision", description: "Document skin and hair photos, then compare over time.", label: "Private photo timeline" },
  { to: "/doctors", icon: Stethoscope, title: "Find a Doctor", description: "Discover fictional specialists and try a booking journey.", label: "GlobalCare Connect" },
  { to: "/vault", icon: FolderHeart, title: "Personal Health Vault", description: "Keep demo reports, appointments and reminders organised.", label: "8 sample records" },
] as const;

function Dashboard() {
  const [showSplash, setShowSplash] = useState(true);
  const [reminderDone, setReminderDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onSkip={() => setShowSplash(false)} />}
      <div data-testid="dashboard-ready" className="nexa-animate-rise">
        <section className="mb-5 flex items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2"><DemoBadge>Demo profile</DemoBadge></div>
            <h1 className="font-display text-[28px] font-extrabold tracking-[-0.045em] sm:text-4xl">Welcome back, Jordan</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">What would you like to understand today?</p>
          </div>
          <Link to="/vault" aria-label="Open notifications" className="relative hidden rounded-2xl border bg-card p-3 text-muted-foreground shadow-sm sm:block"><Bell className="size-5" /><span className="absolute top-2 right-2 size-2 rounded-full bg-teal" /></Link>
        </section>

        <section className="relative isolate mb-6 overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground nexa-lift sm:p-8 lg:p-10">
          <div className="nexa-hero-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <div className="absolute -top-24 -right-20 -z-10 size-80 rounded-full border-[42px] border-teal/10" aria-hidden="true" />
          <div className="absolute right-12 bottom-8 -z-10 hidden lg:block"><HeartPulse className="size-32 text-teal/15" strokeWidth={1} /></div>
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 bg-navy-foreground/8 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-teal uppercase"><Sparkles className="size-3.5" /> Your health companion</div>
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.05em] sm:text-4xl lg:text-[44px]">Questions about your health?<br /><span className="text-teal">Start with understanding.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-navy-foreground/70 sm:text-[15px]">Explore general health information through text or voice in English, Hindi, Hinglish and Tamil.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/assistant" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-extrabold text-teal-foreground transition-all hover:-translate-y-0.5 hover:brightness-105">Start AI consultation <ArrowRight className="size-4" /></Link>
              <span className="text-center text-[11px] text-navy-foreground/55 sm:text-left">Demonstration mode • No live AI</span>
            </div>
          </div>
        </section>

        <section className="mb-7 grid gap-3 sm:grid-cols-3">
          <div className="nexa-card flex items-center gap-3 p-4"><span className="rounded-xl bg-accent p-2.5 text-accent-foreground"><FileHeart className="size-5" /></span><div><p className="text-lg font-extrabold tracking-tight">8</p><p className="text-[11px] text-muted-foreground">Sample records</p></div></div>
          <div className="nexa-card flex items-center gap-3 p-4"><span className="rounded-xl bg-accent p-2.5 text-accent-foreground"><CalendarDays className="size-5" /></span><div><p className="text-sm font-extrabold">18 Dec</p><p className="text-[11px] text-muted-foreground">Demo appointment</p></div></div>
          <div className="nexa-card flex items-center gap-3 p-4"><span className="rounded-xl bg-accent p-2.5 text-accent-foreground"><CheckCircle2 className="size-5" /></span><div><p className="text-sm font-extrabold">On track</p><p className="text-[11px] text-muted-foreground">2 demo reminders</p></div></div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
          <section>
            <div className="mb-4 flex items-end justify-between"><div><p className="text-[10px] font-extrabold tracking-[0.16em] text-accent-foreground uppercase">Your health toolkit</p><h2 className="mt-1 text-xl font-extrabold tracking-[-0.03em]">Explore Nexa</h2></div><Link to="/demo" className="text-xs font-bold text-accent-foreground hover:underline">View walkthrough</Link></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map(({ to, icon: Icon, title, description, label }, index) => (
                <Link key={to} to={to} className={cn("nexa-card group relative overflow-hidden p-5 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg", index === 0 && "sm:col-span-2")}>
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-accent-foreground transition-colors group-hover:bg-accent"><Icon className="size-6" strokeWidth={1.8} /></span>
                    <div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><h3 className="font-display text-[15px] font-extrabold tracking-[-0.025em]">{title}</h3><ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" /></div><p className="mt-1.5 text-xs leading-5 text-muted-foreground">{description}</p><p className="mt-3 text-[10px] font-bold tracking-wide text-accent-foreground uppercase">{label}</p></div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <aside className="space-y-4">
            <section className="nexa-card p-5">
              <div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Today</h2><DemoBadge>Sample</DemoBadge></div>
              <div className="mt-4 rounded-2xl bg-secondary p-4">
                <div className="flex items-start gap-3"><span className="rounded-xl bg-card p-2 text-accent-foreground"><Clock3 className="size-5" /></span><div className="min-w-0"><p className="text-xs font-extrabold">Evening walk reminder</p><p className="mt-1 text-[11px] leading-4 text-muted-foreground">6:30 PM • Sample wellness reminder</p></div></div>
                <button type="button" onClick={() => setReminderDone((done) => !done)} className={cn("mt-4 flex w-full items-center justify-center gap-2 rounded-xl border py-2 text-xs font-bold transition-colors", reminderDone ? "border-success bg-success text-success-foreground" : "bg-card hover:bg-accent")}>{reminderDone ? <CheckCircle2 className="size-4" /> : <Bell className="size-4" />}{reminderDone ? "Marked done" : "Mark as done"}</button>
              </div>
            </section>
            <section className="rounded-2xl border border-destructive/20 bg-danger-soft p-5">
              <div className="flex items-center gap-3"><span className="rounded-xl bg-destructive p-2.5 text-destructive-foreground"><Siren className="size-5" /></span><div><h2 className="text-sm font-extrabold text-destructive">Need urgent help?</h2><p className="text-[11px] text-destructive/70">Emergency guidance & contacts</p></div></div>
              <Link to="/emergency" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-destructive text-xs font-extrabold text-destructive-foreground">Open Emergency SOS <ArrowRight className="size-4" /></Link>
            </section>
            <div className="flex gap-3 px-2 py-1 text-[11px] leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent-foreground" /><p>Educational information only. Nexa does not diagnose conditions or replace a qualified clinician.</p></div>
          </aside>
        </div>
      </div>
    </>
  );
}
