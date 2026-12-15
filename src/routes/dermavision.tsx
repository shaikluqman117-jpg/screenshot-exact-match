import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ChangeEvent } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  ImagePlus,
  Info,
  Lightbulb,
  Plus,
  ScanFace,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";

import skinDayOne from "@/assets/nexa-skin-day-01.png.asset.json";
import skinDayTwentyOne from "@/assets/nexa-skin-day-21.png.asset.json";
import { DemoBadge, InfoNote, PageIntro, primaryButton } from "@/components/nexa/ui";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dermavision")({
  head: () => ({
    meta: [
      { title: "DermaVision — Nexa MedCare AI" },
      { name: "description", content: "Document skin and hair photographs, compare fictional sample photos and learn why consistent photo conditions matter." },
      { property: "og:title", content: "Nexa DermaVision" },
      { property: "og:description", content: "A skin and hair photo documentation timeline without photo-based diagnosis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DermaVisionPage,
});

function DermaVisionPage() {
  const [upload, setUpload] = useState<{ name: string; url: string } | null>(null);
  const [compare, setCompare] = useState(false);
  const [position, setPosition] = useState(50);
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => () => {
    if (upload) URL.revokeObjectURL(upload.url);
  }, [upload]);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Please choose a JPG, PNG or another supported image."); return; }
    if (file.size > 10 * 1024 * 1024) { setError("This demo accepts images up to 10 MB."); return; }
    if (upload) URL.revokeObjectURL(upload.url);
    setUpload({ name: file.name, url: URL.createObjectURL(file) });
    setError("");
  };

  return (
    <div data-testid="dermavision-page">
      <PageIntro eyebrow="Skin & hair documentation" title="DermaVision" description="Build a visual timeline and compare photographs over time. Documentation only—no diagnosis from photos." action={<DemoBadge>Fictional photos</DemoBadge>} />
      <InfoNote className="mb-5"><strong>Photographs can document change, not identify a condition.</strong> For a new, changing or concerning skin or hair symptom, consult a qualified dermatologist.</InfoNote>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]">
        <div className="space-y-5">
          <section className="nexa-card overflow-hidden">
            <div className="flex items-center justify-between gap-3 p-5 sm:px-6"><div><h2 className="text-base font-extrabold">{compare ? "Compare sample photographs" : "Skin photo timeline"}</h2><p className="mt-1 text-xs text-muted-foreground">Two fictional entries • Same freckle, different lighting</p></div><button type="button" onClick={() => setCompare((current) => !current)} className={cn("inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold", compare ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}><ArrowLeftRight className="size-4" />{compare ? "Timeline" : "Compare"}</button></div>
            {compare ? <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <div className="relative mx-auto aspect-square max-w-xl overflow-hidden rounded-2xl bg-secondary select-none">
                <img src={skinDayTwentyOne.url} alt="Fictional forearm sample photographed under warmer lighting on 21 December" width={1254} height={1254} className="absolute inset-0 size-full object-cover" />
                <img src={skinDayOne.url} alt="Fictional forearm sample photographed under neutral lighting on 1 December" width={1254} height={1254} className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
                <span className="absolute inset-y-0 w-0.5 bg-card shadow-lg" style={{ left: `${position}%` }} aria-hidden="true"><span className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card text-primary shadow-lg"><ArrowLeftRight className="size-4" /></span></span>
                <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1.5 text-[10px] font-bold text-navy-foreground">01 Dec • Neutral</span><span className="absolute top-3 right-3 rounded-full bg-navy/85 px-3 py-1.5 text-[10px] font-bold text-navy-foreground">21 Dec • Warm</span>
              </div>
              <label htmlFor="compare-position" className="sr-only">Move comparison divider</label><input id="compare-position" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="mt-5 w-full accent-[var(--primary)]" />
              <p className="text-center text-[11px] text-muted-foreground">Drag the divider to compare. Lighting differences can change appearance.</p>
            </div> : <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2 sm:px-6 sm:pb-6">
              {[{ src: skinDayOne.url, date: "01 Dec 2026", label: "Baseline photo", tone: "Neutral daylight" }, { src: skinDayTwentyOne.url, date: "21 Dec 2026", label: "Follow-up photo", tone: "Warmer indoor light" }].map((photo) => <article key={photo.date} className="overflow-hidden rounded-2xl border bg-card"><img src={photo.src} alt={`Fictional forearm documentation, ${photo.tone}`} width={1254} height={1254} loading="lazy" className="aspect-square w-full object-cover" /><div className="p-4"><div className="flex items-center justify-between"><p className="text-xs font-extrabold">{photo.label}</p><DemoBadge>Sample</DemoBadge></div><p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground"><CalendarDays className="size-3.5" />{photo.date}</p><p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground"><Lightbulb className="size-3.5" />{photo.tone}</p></div></article>)}
            </div>}
          </section>

          <section className="nexa-card p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4"><div><h2 className="text-base font-extrabold">Add to your timeline</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">Document a photo and a short observation. Nothing is uploaded or analysed.</p></div><span className="rounded-xl bg-accent p-2.5 text-accent-foreground"><Plus className="size-5" /></span></div>
            {!upload ? <label className="mt-5 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-input bg-secondary/60 p-5 text-center hover:border-teal hover:bg-accent"><input type="file" accept="image/*" capture="environment" onChange={handleFile} className="sr-only" /><Camera className="size-7 text-accent-foreground" /><span className="mt-3 text-xs font-extrabold">Take or choose a photo</span><span className="mt-1 text-[10px] text-muted-foreground">Avoid identifiable patient information</span></label> : <div className="mt-5 grid gap-4 sm:grid-cols-[140px_minmax(0,1fr)]"><div className="relative"><img src={upload.url} alt="Newly selected documentation" width={280} height={280} className="aspect-square size-full rounded-2xl object-cover" /><button type="button" onClick={() => setUpload(null)} aria-label="Remove new photo" className="absolute top-2 right-2 rounded-full bg-card p-1.5 shadow"><X className="size-3.5" /></button></div><div><p className="truncate text-xs font-bold">{upload.name}</p><p className="mt-1 text-[10px] text-muted-foreground">Ready in this tab • Not analysed</p><label htmlFor="skin-note" className="mt-4 block text-[10px] font-extrabold uppercase">Observation note</label><textarea id="skin-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="e.g. Photo taken in daylight" className="mt-2 min-h-20 w-full rounded-xl border bg-background p-3 text-xs outline-hidden focus:border-teal" /><button type="button" onClick={() => { setSavedNote(note || "Photo documented without a note."); setNote(""); }} className={cn(primaryButton, "mt-2 w-full")}><Check className="size-4" /> Add demo entry</button></div></div>}
            {error && <p role="alert" className="mt-3 text-xs text-destructive">{error}</p>}{savedNote && <p role="status" className="mt-4 rounded-xl bg-success p-3 text-xs text-success-foreground">Demo entry added for this session: “{savedNote}”</p>}
          </section>
        </div>

        <aside className="space-y-5">
          <section className="nexa-card p-5"><div className="flex items-center gap-2"><ScanFace className="size-5 text-accent-foreground" /><h2 className="text-sm font-extrabold">Better photo documentation</h2></div><div className="mt-4 space-y-4">{[{ title: "Keep lighting consistent", detail: "Use similar natural light and avoid beauty filters." }, { title: "Match angle and distance", detail: "A consistent view makes visual comparison more useful." }, { title: "Record what you notice", detail: "Dates and observations are more useful than an automated label." }].map((item, index) => <div key={item.title} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary text-[11px] font-extrabold text-accent-foreground">0{index + 1}</span><div><p className="text-xs font-extrabold">{item.title}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">{item.detail}</p></div></div>)}</div></section>
          <section className="overflow-hidden rounded-3xl bg-navy p-5 text-navy-foreground"><Stethoscope className="size-7 text-teal" /><h2 className="mt-4 text-lg font-extrabold tracking-tight">Want professional input?</h2><p className="mt-2 text-xs leading-5 text-navy-foreground/65">Explore fictional dermatology profiles and try the demo booking experience.</p><Link to="/doctors" search={{ q: "", specialty: "Dermatology" }} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal px-4 text-xs font-extrabold text-teal-foreground">Find a dermatologist <ArrowRight className="size-4" /></Link></section>
          <div className="flex gap-2.5 px-2 text-[10px] leading-4 text-muted-foreground"><ShieldCheck className="size-4 shrink-0" />Fictional sample images were generated for this prototype and do not depict a real patient.</div>
        </aside>
      </div>
    </div>
  );
}
