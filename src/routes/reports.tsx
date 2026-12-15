import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  FileImage,
  FileText,
  FlaskConical,
  Info,
  LoaderCircle,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";

import { DemoBadge, InfoNote, PageIntro, primaryButton, secondaryButton } from "@/components/nexa/ui";
import { reportResults, type ReportStatus } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Medical Report Intelligence — Nexa MedCare AI" },
      { name: "description", content: "Upload a document for a transparent demo or explore a fictional blood report with clear value explanations." },
      { property: "og:title", content: "Nexa Medical Report Intelligence" },
      { property: "og:description", content: "Explore fictional lab values, reference ranges and plain-language explanations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportsPage,
});

const statusStyles: Record<ReportStatus, string> = {
  normal: "bg-success text-success-foreground",
  low: "bg-warning text-warning-foreground",
  high: "bg-danger-soft text-destructive",
};

function ReportsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [sampleState, setSampleState] = useState<"idle" | "loading" | "ready">("idle");
  const [expanded, setExpanded] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    const supported = selected.type === "application/pdf" || selected.type.startsWith("image/");
    if (!supported) {
      setError("Please choose a PDF or an image file such as JPG or PNG.");
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setError("This demo accepts files up to 10 MB.");
      return;
    }
    setError("");
    setFile(selected);
    setSampleState("idle");
  };

  const loadSample = () => {
    setFile(null);
    setError("");
    setSampleState("loading");
    timerRef.current = window.setTimeout(() => setSampleState("ready"), 850);
  };

  const clearFile = () => {
    setFile(null);
    setPreview("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div data-testid="reports-page">
      <PageIntro eyebrow="Medical report intelligence" title="Make lab values easier to read" description="Upload a PDF or image to test the interface, or open a fictional blood report for a complete explanation experience." action={<DemoBadge>Fictional analysis</DemoBadge>} />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <div className="space-y-5">
          <section className="nexa-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3"><div><h2 className="text-base font-extrabold tracking-tight">Add a medical report</h2><p className="mt-1 text-xs text-muted-foreground">PDF, JPG or PNG • Maximum 10 MB</p></div><span className="rounded-xl bg-accent p-2.5 text-accent-foreground"><UploadCloud className="size-5" /></span></div>
            <label className="mt-5 flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-input bg-secondary/60 p-6 text-center transition-colors hover:border-teal hover:bg-accent/60">
              <input ref={inputRef} type="file" accept="application/pdf,image/*" onChange={handleFile} className="sr-only" />
              <span className="grid size-14 place-items-center rounded-2xl bg-card text-accent-foreground shadow-sm"><UploadCloud className="size-7" /></span>
              <span className="mt-4 text-sm font-extrabold">Choose a report</span>
              <span className="mt-1 text-xs leading-5 text-muted-foreground">Use your camera or files on mobile.<br />No file is uploaded to a server.</span>
            </label>
            {error && <div role="alert" className="mt-3 flex gap-2 rounded-xl bg-danger-soft p-3 text-xs text-destructive"><AlertCircle className="size-4 shrink-0" />{error}</div>}
            {file && <div className="mt-4 rounded-2xl border bg-card p-4">
              <div className="flex items-center gap-3">{preview ? <img src={preview} alt="Selected report preview" width={56} height={56} className="size-14 rounded-xl object-cover" /> : <span className="grid size-12 place-items-center rounded-xl bg-secondary text-accent-foreground"><FileText className="size-6" /></span>}<div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold">{file.name}</p><p className="mt-1 text-[10px] text-muted-foreground">{(file.size / 1024).toFixed(0)} KB • Ready in this tab</p></div><button type="button" onClick={clearFile} aria-label="Remove selected report" className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"><X className="size-4" /></button></div>
              <InfoNote tone="warning" className="mt-3"><strong>No values extracted.</strong> Real OCR and PDF extraction are not connected. This file has not been medically analysed.</InfoNote>
            </div>}
            <div className="my-5 flex items-center gap-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase"><span className="h-px flex-1 bg-border" />or explore instantly<span className="h-px flex-1 bg-border" /></div>
            <button type="button" onClick={loadSample} disabled={sampleState === "loading"} className={cn(primaryButton, "w-full")}>{sampleState === "loading" ? <><LoaderCircle className="size-4 animate-spin" /> Opening fictional report…</> : <><FlaskConical className="size-4" /> Use sample blood report</>}</button>
          </section>
          <div className="flex gap-3 px-2 text-[11px] leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent-foreground" /><p>Only use reports you are authorised to handle. This demonstration performs no server upload and provides no diagnosis.</p></div>
        </div>

        <section className="nexa-card min-w-0 overflow-hidden">
          {sampleState === "ready" ? <div className="nexa-animate-rise">
            <div className="border-b border-border bg-navy p-5 text-navy-foreground sm:p-6">
              <div className="flex items-start justify-between gap-4"><div><DemoBadge className="mb-3">Fictional sample</DemoBadge><h2 className="text-xl font-extrabold tracking-tight">Complete Blood Count +</h2><p className="mt-1 text-xs text-navy-foreground/60">Nexa Sample Laboratory • 12 Dec 2026</p></div><span className="rounded-2xl bg-navy-foreground/10 p-3 text-teal"><Activity className="size-6" /></span></div>
              <div className="mt-5 grid grid-cols-3 gap-2">{(["normal", "low", "high"] as const).map((status) => <div key={status} className="rounded-xl bg-navy-foreground/8 p-3 text-center"><p className="text-lg font-extrabold">{reportResults.filter((result) => result.status === status).length}</p><p className="text-[10px] text-navy-foreground/60 capitalize">{status}</p></div>)}</div>
            </div>
            <div className="divide-y divide-border">
              {reportResults.map((result) => <div key={result.name} className="p-4 sm:px-6">
                <button type="button" onClick={() => setExpanded(expanded === result.name ? null : result.name)} className="w-full text-left" aria-expanded={expanded === result.name}>
                  <div className="flex items-center gap-3"><div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold sm:text-sm">{result.name}</p><p className="mt-1 text-[10px] text-muted-foreground">Reference: {result.range} {result.unit}</p></div><div className="text-right"><p className="text-base font-extrabold tracking-tight">{result.value} <span className="text-[10px] font-medium text-muted-foreground">{result.unit}</span></p></div><span className={cn("inline-flex w-[68px] shrink-0 items-center justify-center gap-1 rounded-full px-2 py-1 text-[9px] font-extrabold uppercase", statusStyles[result.status])}>{result.status === "low" && <ArrowDown className="size-3" />}{result.status === "high" && <ArrowUp className="size-3" />}{result.status === "normal" && <Check className="size-3" />}{result.status}</span><ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", expanded === result.name && "rotate-180")} /></div>
                  <div className="mt-3 flex items-center gap-2"><span className="text-[9px] text-muted-foreground">Low</span><div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"><span className="absolute inset-y-0 left-[25%] right-[20%] bg-success" /><span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary shadow" style={{ left: `${result.position}%` }} /></div><span className="text-[9px] text-muted-foreground">High</span></div>
                </button>
                {expanded === result.name && <div className="mt-4 flex gap-2 rounded-xl bg-secondary p-3 text-[11px] leading-5 text-secondary-foreground"><Info className="mt-0.5 size-4 shrink-0 text-accent-foreground" />{result.explanation}</div>}
              </div>)}
            </div>
            <div className="bg-secondary/70 p-5 text-[11px] leading-5 text-muted-foreground sm:px-6"><strong className="text-foreground">What do these results mean?</strong><p className="mt-1">Reference ranges vary between laboratories. A flagged value is not a diagnosis. Discuss the complete report and your symptoms with a qualified healthcare professional.</p></div>
          </div> : <div className="flex min-h-[590px] flex-col items-center justify-center p-8 text-center">
            {sampleState === "loading" ? <><LoaderCircle className="size-10 animate-spin text-accent-foreground" /><h2 className="mt-5 text-lg font-extrabold">Preparing the sample view</h2><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">Loading pre-written fictional values—not analysing a real document.</p></> : <><div className="relative"><span className="grid size-24 place-items-center rounded-3xl bg-secondary text-accent-foreground"><FileImage className="size-10" strokeWidth={1.5} /></span><span className="absolute -right-2 -bottom-2 grid size-9 place-items-center rounded-xl bg-teal text-teal-foreground"><FlaskConical className="size-4" /></span></div><h2 className="mt-6 text-lg font-extrabold tracking-tight">Your report workspace</h2><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">Choose a document to test uploading, or load the sample to explore six fictional lab values and simple explanations.</p><button type="button" onClick={loadSample} className={cn(secondaryButton, "mt-6")}>Open fictional sample</button></>}
          </div>}
        </section>
      </div>
    </div>
  );
}
