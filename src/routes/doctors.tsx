import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Globe2,
  Languages,
  MapPin,
  Search,
  Stethoscope,
  Video,
} from "lucide-react";

import { DemoBadge, InfoNote, Modal, PageIntro, primaryButton, secondaryButton } from "@/components/nexa/ui";
import { doctors, type Doctor } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const doctorSearchSchema = z.object({
  q: z.string().default("").catch(""),
  specialty: z.string().default("All").catch("All"),
});

export const Route = createFileRoute("/doctors")({
  validateSearch: doctorSearchSchema,
  head: () => ({
    meta: [
      { title: "GlobalCare Connect — Nexa MedCare AI" },
      { name: "description", content: "Discover clearly labelled fictional doctor profiles and try a demonstration appointment booking flow." },
      { property: "og:title", content: "Nexa GlobalCare Connect" },
      { property: "og:description", content: "Explore fictional local and international specialist profiles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DoctorsPage,
});

const specialties = ["All", "General Medicine", "Dermatology", "Endocrinology", "Cardiology"];
const demoDates = ["Fri, 18 Dec", "Sat, 19 Dec", "Mon, 21 Dec"];
const demoTimes = ["09:00", "10:30", "14:00", "16:30"];

function DoctorsPage() {
  const { q, specialty } = Route.useSearch();
  const navigate = Route.useNavigate();
  const safeSpecialty = specialties.includes(specialty) ? specialty : "All";
  const [selected, setSelected] = useState<Doctor | null>(null);
  const [step, setStep] = useState<"profile" | "schedule" | "confirmed">("profile");
  const [date, setDate] = useState(demoDates[0] ?? "");
  const [time, setTime] = useState(demoTimes[1] ?? "");

  const filtered = doctors.filter((doctor) => {
    const matchesSpecialty = safeSpecialty === "All" || doctor.specialty === safeSpecialty;
    const query = q.trim().toLowerCase();
    const matchesQuery = !query || `${doctor.name} ${doctor.specialty} ${doctor.location}`.toLowerCase().includes(query);
    return matchesSpecialty && matchesQuery;
  });

  const openDoctor = (doctor: Doctor) => { setSelected(doctor); setStep("profile"); };
  const close = () => { setSelected(null); setStep("profile"); };

  return (
    <div data-testid="doctors-page">
      <PageIntro eyebrow="GlobalCare Connect" title="Find the right specialist" description="Explore fictional local and international profiles, then try a transparent appointment booking journey." action={<DemoBadge>All profiles fictional</DemoBadge>} />
      <InfoNote className="mb-5"><strong>Demo booking only.</strong> These doctors are fictional. Confirming a time creates no real appointment and sends no personal information.</InfoNote>

      <section className="nexa-card mb-5 p-4 sm:p-5">
        <label htmlFor="doctor-search" className="sr-only">Search demo doctors</label>
        <div className="relative"><Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" /><input id="doctor-search" value={q} onChange={(event) => navigate({ search: (previous) => ({ ...previous, q: event.target.value }) })} placeholder="Search by doctor, specialty or location" className="min-h-12 w-full rounded-xl border bg-background pr-4 pl-11 text-sm outline-hidden placeholder:text-muted-foreground focus:border-teal" /></div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">{specialties.map((item) => <button key={item} type="button" onClick={() => navigate({ search: (previous) => ({ ...previous, specialty: item }) })} aria-pressed={safeSpecialty === item} className={cn("shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-bold transition-colors", safeSpecialty === item ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary")}>{item}</button>)}</div>
      </section>

      <div className="mb-4 flex items-center justify-between"><p className="text-xs font-semibold text-muted-foreground">{filtered.length} fictional {filtered.length === 1 ? "specialist" : "specialists"}</p><span className="flex items-center gap-1.5 text-[10px] font-bold text-accent-foreground"><Globe2 className="size-3.5" /> International discovery</span></div>
      {filtered.length > 0 ? <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {filtered.map((doctor) => <article key={doctor.id} className="nexa-card group p-5 transition-all hover:-translate-y-1 hover:border-teal/40 sm:p-6">
          <div className="flex items-start gap-4"><div className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-navy text-lg font-extrabold text-navy-foreground"><span>{doctor.initials}</span><span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full border-2 border-card bg-teal text-teal-foreground"><Check className="size-3" /></span></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div><h2 className="text-base font-extrabold tracking-tight">{doctor.name}</h2><p className="mt-1 text-xs font-semibold text-accent-foreground">{doctor.specialty}</p></div><DemoBadge>Demo</DemoBadge></div><p className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground"><MapPin className="size-3" />{doctor.location}</p></div></div>
          <div className="mt-5 grid grid-cols-2 gap-2"><div className="rounded-xl bg-secondary p-3"><Award className="size-4 text-accent-foreground" /><p className="mt-2 text-[10px] text-muted-foreground">Experience</p><p className="mt-0.5 text-xs font-extrabold">{doctor.experience}</p></div><div className="rounded-xl bg-secondary p-3"><Languages className="size-4 text-accent-foreground" /><p className="mt-2 text-[10px] text-muted-foreground">Languages</p><p className="mt-0.5 truncate text-xs font-extrabold">{doctor.languages.join(", ")}</p></div></div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-success bg-success p-3 text-[11px] font-bold text-success-foreground"><CalendarDays className="size-4" /> Next demo slot: {doctor.nextAvailable}</div>
          <div className="mt-5 flex gap-2"><button type="button" onClick={() => openDoctor(doctor)} className={cn(secondaryButton, "flex-1")}>View profile</button><button type="button" onClick={() => { openDoctor(doctor); setStep("schedule"); }} className={cn(primaryButton, "flex-1")}>Book demo <ChevronRight className="size-4" /></button></div>
        </article>)}
      </div> : <div className="nexa-card flex min-h-72 flex-col items-center justify-center p-8 text-center"><Search className="size-8 text-muted-foreground" /><h2 className="mt-4 text-lg font-extrabold">No demo profiles found</h2><p className="mt-2 text-xs text-muted-foreground">Try another name or choose a different specialty.</p><button type="button" onClick={() => navigate({ search: { q: "", specialty: "All" } })} className={cn(secondaryButton, "mt-5")}>Clear filters</button></div>}

      {selected && <Modal title={step === "confirmed" ? "Demo booking complete" : selected.name} description={step === "confirmed" ? "No real appointment was created" : `${selected.specialty} • Fictional demonstration profile`} onClose={close}>
        {step === "profile" && <div><div className="flex items-center gap-4 rounded-2xl bg-secondary p-4"><span className="grid size-16 place-items-center rounded-2xl bg-navy text-lg font-extrabold text-navy-foreground">{selected.initials}</span><div><DemoBadge>Demo doctor</DemoBadge><p className="mt-2 text-xs font-bold">{selected.experience} experience</p><p className="mt-1 text-[11px] text-muted-foreground">{selected.languages.join(" • ")}</p></div></div><p className="mt-4 text-xs leading-6 text-muted-foreground">{selected.bio}</p><div className="mt-4 space-y-2 text-xs"><p className="flex items-center gap-2"><MapPin className="size-4 text-accent-foreground" />{selected.location}</p><p className="flex items-center gap-2"><Video className="size-4 text-accent-foreground" />Video consultation interface</p><p className="flex items-center gap-2"><CalendarDays className="size-4 text-accent-foreground" />Next availability: {selected.nextAvailable}</p></div><button type="button" onClick={() => setStep("schedule")} className={cn(primaryButton, "mt-6 w-full")}>Choose a demo time <ArrowRight className="size-4" /></button></div>}
        {step === "schedule" && <div><InfoNote className="mb-4">This demonstrates the booking interface only. Do not enter real patient or payment details.</InfoNote><h3 className="text-xs font-extrabold">1. Choose a date</h3><div className="mt-2 grid grid-cols-3 gap-2">{demoDates.map((item) => <button key={item} type="button" onClick={() => setDate(item)} className={cn("rounded-xl border p-3 text-[11px] font-bold", date === item ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>{item}</button>)}</div><h3 className="mt-5 text-xs font-extrabold">2. Choose a time</h3><div className="mt-2 grid grid-cols-4 gap-2">{demoTimes.map((item) => <button key={item} type="button" onClick={() => setTime(item)} className={cn("rounded-xl border p-3 text-[11px] font-bold", time === item ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>{item}</button>)}</div><div className="mt-5 rounded-xl bg-secondary p-4"><p className="flex items-center gap-2 text-xs font-bold"><Video className="size-4 text-accent-foreground" />Demo video consultation</p><p className="mt-1 text-[11px] text-muted-foreground">{date} at {time} • No payment required</p></div><button type="button" onClick={() => setStep("confirmed")} className={cn(primaryButton, "mt-5 w-full")}><CalendarCheck className="size-4" /> Confirm demo booking</button></div>}
        {step === "confirmed" && <div className="text-center"><span className="mx-auto grid size-20 place-items-center rounded-full bg-success text-success-foreground"><CheckCircle2 className="size-10" /></span><h3 className="mt-5 text-lg font-extrabold">{date} at {time}</h3><p className="mt-2 text-sm text-muted-foreground">{selected.name} • {selected.specialty}</p><div className="mt-5 rounded-2xl bg-secondary p-4"><p className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Demonstration reference</p><p className="mt-1 font-mono text-lg font-extrabold">DEMO-{selected.id === "maya-chen" ? "1024" : "2048"}</p></div><p className="mt-4 text-xs leading-5 text-muted-foreground">Nothing was sent and no real clinician was booked. In a connected product, confirmation and joining instructions would appear here.</p><button type="button" onClick={close} className={cn(primaryButton, "mt-6 w-full")}>Done</button></div>}
      </Modal>}
    </div>
  );
}
