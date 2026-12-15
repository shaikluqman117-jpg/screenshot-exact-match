import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ChangeEvent } from "react";
import { z } from "zod";
import {
  AlertTriangle,
  Barcode,
  Camera,
  Check,
  FileImage,
  ImagePlus,
  Info,
  LoaderCircle,
  Package,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react";

import { DemoBadge, InfoNote, PageIntro, primaryButton, secondaryButton } from "@/components/nexa/ui";
import { cn } from "@/lib/utils";

const scanSearchSchema = z.object({ tab: z.string().default("package").catch("package") });

export const Route = createFileRoute("/mediscan")({
  validateSearch: scanSearchSchema,
  head: () => ({
    meta: [
      { title: "MediScan AI — Nexa MedCare AI" },
      { name: "description", content: "Try medicine package photo and barcode interfaces with a clearly labelled fictional demonstration package." },
      { property: "og:title", content: "Nexa MediScan AI" },
      { property: "og:description", content: "Explore medicine packaging information without guessing unknown medicines." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediScanPage,
});

type BarcodeDetectorConstructor = new (options?: { formats?: string[] }) => { detect: (source: ImageBitmap) => Promise<Array<{ rawValue: string }>> };

function MediScanPage() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeTab = tab === "barcode" ? "barcode" : "package";
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [demoVisible, setDemoVisible] = useState(false);
  const [error, setError] = useState("");
  const [barcodeState, setBarcodeState] = useState<"idle" | "scanning" | "found" | "not-found" | "unsupported">("idle");
  const [barcodeValue, setBarcodeValue] = useState("");

  useEffect(() => {
    if (!file) { setPreview(""); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const scanBarcode = async (selected: File) => {
    const Detector = (window as unknown as { BarcodeDetector?: BarcodeDetectorConstructor }).BarcodeDetector;
    if (!Detector) { setBarcodeState("unsupported"); return; }
    setBarcodeState("scanning");
    try {
      const bitmap = await createImageBitmap(selected);
      const detector = new Detector({ formats: ["ean_13", "ean_8", "code_128", "qr_code"] });
      const codes = await detector.detect(bitmap);
      bitmap.close();
      const value = codes[0]?.rawValue;
      if (value) { setBarcodeValue(value); setBarcodeState("found"); }
      else setBarcodeState("not-found");
    } catch {
      setBarcodeState("not-found");
    }
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith("image/")) { setError("Please choose an image of the medicine packaging."); return; }
    if (selected.size > 10 * 1024 * 1024) { setError("This demo accepts images up to 10 MB."); return; }
    setError("");
    setFile(selected);
    setDemoVisible(false);
    setBarcodeValue("");
    setBarcodeState("idle");
    if (activeTab === "barcode") void scanBarcode(selected);
  };

  const clear = () => {
    setFile(null);
    setBarcodeState("idle");
    setBarcodeValue("");
    setError("");
  };

  return (
    <div data-testid="mediscan-page">
      <PageIntro eyebrow="Medicine packaging information" title="MediScan AI" description="Explore package photos and browser-supported barcode detection. Unknown products are never identified by guessing." action={<DemoBadge>Packaging demo</DemoBadge>} />
      <InfoNote tone="warning" className="mb-5"><strong>No medicine identification service is connected.</strong> Do not use this demo to decide whether to take a medicine. Check the actual label with a pharmacist.</InfoNote>

      <div className="mx-auto max-w-5xl">
        <div className="mb-5 grid grid-cols-2 rounded-2xl bg-secondary p-1.5">
          <button type="button" onClick={() => navigate({ search: { tab: "package" } })} className={cn("flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-colors", activeTab === "package" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground")}><ImagePlus className="size-4" /> Package photo</button>
          <button type="button" onClick={() => navigate({ search: { tab: "barcode" } })} className={cn("flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-colors", activeTab === "barcode" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground")}><Barcode className="size-4" /> Barcode</button>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="nexa-card p-5 sm:p-6">
            <div className="flex items-center justify-between"><div><h2 className="text-base font-extrabold">{activeTab === "package" ? "Photograph the package" : "Detect a barcode"}</h2><p className="mt-1 text-xs text-muted-foreground">Use a clear, well-lit image of the original packaging.</p></div><span className="rounded-xl bg-accent p-2.5 text-accent-foreground">{activeTab === "package" ? <Camera className="size-5" /> : <ScanLine className="size-5" />}</span></div>
            {!file ? <label className="relative mt-5 flex min-h-[300px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-input bg-navy p-6 text-center text-navy-foreground">
              <input type="file" accept="image/*" capture="environment" onChange={handleFile} className="sr-only" />
              <div className="absolute inset-8 rounded-2xl border border-teal/35" aria-hidden="true" /><ScanLine className="absolute top-1/2 left-1/2 h-px w-2/3 -translate-x-1/2 -translate-y-1/2 bg-teal text-teal shadow-[0_0_18px_var(--teal)]" />
              <span className="relative grid size-16 place-items-center rounded-full bg-navy-foreground/10 text-teal"><Camera className="size-7" /></span><span className="relative mt-4 text-sm font-extrabold">Open camera or choose photo</span><span className="relative mt-1 text-[11px] text-navy-foreground/60">The image stays in this browser tab</span>
            </label> : <div className="relative mt-5 min-h-[300px] overflow-hidden rounded-2xl bg-navy"><img src={preview} alt="Selected medicine package" width={640} height={480} className="h-[300px] w-full object-contain" /><button type="button" onClick={clear} aria-label="Remove package photo" className="absolute top-3 right-3 rounded-full bg-card p-2 text-foreground shadow-lg"><X className="size-4" /></button><span className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1.5 text-[10px] font-bold text-navy-foreground">Photo selected • No product identified</span></div>}
            {error && <p role="alert" className="mt-3 rounded-xl bg-danger-soft p-3 text-xs text-destructive">{error}</p>}
            {file && activeTab === "package" && <InfoNote className="mt-4">Image received. Label OCR is not connected, so no product name, ingredients or warnings were read.</InfoNote>}
            {file && activeTab === "barcode" && <div className="mt-4 rounded-2xl bg-secondary p-4 text-xs leading-5">
              {barcodeState === "scanning" && <span className="flex items-center gap-2"><LoaderCircle className="size-4 animate-spin" /> Detecting a barcode in this photo…</span>}
              {barcodeState === "found" && <div><span className="flex items-center gap-2 font-extrabold text-success-foreground"><Check className="size-4" /> Barcode detected</span><p className="mt-2 rounded-lg bg-card p-3 font-mono text-sm">{barcodeValue}</p><p className="mt-2 text-muted-foreground">No product database is connected, so this number has not been matched to a medicine.</p></div>}
              {barcodeState === "not-found" && "No barcode could be read. Try a sharper, close-up image. No product has been identified."}
              {barcodeState === "unsupported" && "Barcode detection is not supported by this browser. You can still explore the fictional package demonstration."}
            </div>}
            <div className="my-5 flex items-center gap-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
            <button type="button" onClick={() => { clear(); setDemoVisible(true); }} className={cn(primaryButton, "w-full")}><Package className="size-4" /> Load fictional medicine package</button>
          </section>

          <section className="nexa-card overflow-hidden">
            {demoVisible ? <div className="nexa-animate-rise">
              <div className="flex min-h-44 items-center justify-center bg-secondary p-6">
                <div className="relative w-full max-w-xs rotate-[-3deg] rounded-xl border border-border bg-card p-5 shadow-xl">
                  <div className="absolute inset-y-0 left-0 w-3 rounded-l-xl bg-teal" /><div className="pl-3"><DemoBadge>Fictional package</DemoBadge><h3 className="mt-3 text-2xl font-extrabold tracking-[-0.05em] text-primary">NexaRelief<span className="text-teal">+</span></h3><p className="text-xs font-bold text-muted-foreground">PARACETAMOL 500 mg • DEMO LABEL</p><div className="mt-5 flex items-end justify-between"><p className="text-[10px] font-bold">20 film-coated tablets</p><Barcode className="h-8 w-20 text-primary" strokeWidth={1.4} /></div></div>
                </div>
              </div>
              <div className="p-5 sm:p-6"><div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">NexaRelief+</h2><DemoBadge>Not a real product</DemoBadge></div>
                <dl className="mt-5 space-y-4">
                  <div className="rounded-xl bg-secondary p-4"><dt className="text-[10px] font-extrabold tracking-wider text-muted-foreground uppercase">Illustrative label ingredient</dt><dd className="mt-1 text-sm font-bold">Paracetamol 500 mg</dd><dd className="mt-1 text-[11px] leading-4 text-muted-foreground">Printed on fictional packaging; not verified against any real product.</dd></div>
                  <div className="grid grid-cols-2 gap-3"><div><dt className="text-[10px] font-bold text-muted-foreground uppercase">Pack size</dt><dd className="mt-1 text-xs font-bold">20 tablets</dd></div><div><dt className="text-[10px] font-bold text-muted-foreground uppercase">Demo batch</dt><dd className="mt-1 text-xs font-bold">NX-DEMO-01</dd></div></div>
                  <div className="rounded-xl border border-warning bg-warning p-4"><dt className="flex items-center gap-2 text-xs font-extrabold text-warning-foreground"><AlertTriangle className="size-4" /> Label warning</dt><dd className="mt-2 text-[11px] leading-5 text-warning-foreground">This is demonstration packaging, not medication guidance. For a real medicine, read the original label and ask a pharmacist if anything is unclear.</dd></div>
                </dl>
              </div>
            </div> : <div className="flex min-h-[520px] flex-col items-center justify-center p-8 text-center"><span className="grid size-24 place-items-center rounded-3xl bg-secondary text-accent-foreground"><Package className="size-10" strokeWidth={1.5} /></span><h2 className="mt-6 text-lg font-extrabold">Package details appear here</h2><p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">Load the fictional package to see product, packaging and warning fields. Your own photos are never matched to a guessed product.</p><div className="mt-6 grid w-full max-w-xs grid-cols-2 gap-2 text-left"><div className="rounded-xl bg-secondary p-3"><FileImage className="size-4 text-accent-foreground" /><p className="mt-2 text-[10px] font-bold">Label OCR</p><p className="text-[9px] text-muted-foreground">Not connected</p></div><div className="rounded-xl bg-secondary p-3"><ShieldCheck className="size-4 text-accent-foreground" /><p className="mt-2 text-[10px] font-bold">Safe fallback</p><p className="text-[9px] text-muted-foreground">No guessing</p></div></div></div>}
          </section>
        </div>
      </div>
    </div>
  );
}
