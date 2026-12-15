import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  ChevronRight,
  Clock3,
  History,
  Languages,
  Mic,
  MicOff,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  User,
  Volume2,
} from "lucide-react";

import { DemoBadge, InfoNote, LoadingDots, PageIntro, primaryButton, secondaryButton } from "@/components/nexa/ui";
import { getAssistantReply, languages, type AssistantReply, type Language } from "@/lib/assistant";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "AI Health Assistant — Nexa MedCare AI" },
      { name: "description", content: "Try a clearly labelled, multilingual demonstration health conversation with text and supported browser speech controls." },
      { property: "og:title", content: "Nexa AI Health Assistant" },
      { property: "og:description", content: "General health education in a transparent, rule-based demonstration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssistantPage,
});

type Message = { id: number; role: "assistant" | "user"; content: string; urgent?: boolean };

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: Array<Array<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

type RecognitionWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const initialMessage: Message = {
  id: 1,
  role: "assistant",
  content: "Hello, I’m Nexa’s demonstration assistant. You can ask a general health question or choose a prompt below. I provide educational information, not a diagnosis or prescription.",
};

const prompts = ["I’ve had a sore throat for two days", "How can I prepare for a doctor visit?", "When is a headache concerning?"];

function AssistantPage() {
  const [language, setLanguage] = useState<Language>("English");
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [notice, setNotice] = useState("");
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const nextId = useRef(2);
  const recognition = useRef<Recognition | null>(null);
  const timer = useRef<number | null>(null);
  const chatEnd = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const speechWindow = window as RecognitionWindow;
    setSpeechSupported(Boolean(speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition));
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      recognition.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages, thinking]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean || thinking) return;
    const userMessage: Message = { id: nextId.current++, role: "user", content: clean };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setThinking(true);
    setReply(null);
    setNotice("");
    timer.current = window.setTimeout(() => {
      const result = getAssistantReply(clean, language);
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", content: result.content, urgent: result.urgent }]);
      setReply(result);
      setThinking(false);
    }, 650);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  const toggleListening = () => {
    if (listening) {
      recognition.current?.stop();
      setListening(false);
      return;
    }
    const speechWindow = window as RecognitionWindow;
    const Constructor = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Constructor) {
      setNotice("Voice input is not supported in this browser. You can still type your question.");
      return;
    }
    const instance = new Constructor();
    instance.lang = language === "Hindi" ? "hi-IN" : language === "Tamil" ? "ta-IN" : "en-IN";
    instance.continuous = false;
    instance.interimResults = false;
    instance.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    instance.onerror = () => {
      setNotice("The microphone could not capture speech. Check browser permission or type instead.");
      setListening(false);
    };
    instance.onend = () => setListening(false);
    recognition.current = instance;
    try {
      instance.start();
      setListening(true);
      setNotice("Listening… speak naturally, then pause.");
    } catch {
      setNotice("Voice input could not start. Check microphone permission and try again.");
    }
  };

  const speak = (message: Message) => {
    if (!("speechSynthesis" in window)) {
      setNotice("Spoken responses are not supported in this browser.");
      return;
    }
    if (speakingId === message.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message.content);
    utterance.lang = language === "Hindi" ? "hi-IN" : language === "Tamil" ? "ta-IN" : "en-IN";
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    window.speechSynthesis.speak(utterance);
    setSpeakingId(message.id);
  };

  const newChat = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setMessages([initialMessage]);
    setReply(null);
    setThinking(false);
    setInput("");
    setNotice("");
  };

  return (
    <div data-testid="assistant-page">
      <PageIntro eyebrow="Nexa intelligence" title="AI Health Assistant" description="A transparent demonstration of a multilingual health conversation—not a live AI model or diagnostic service." action={<DemoBadge>Rule-based demo</DemoBadge>} />
      <InfoNote className="mb-5"><strong>Demonstration mode.</strong> Responses come from pre-written educational rules. No information is sent to an AI model.</InfoNote>

      <div className="grid gap-5 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
        <aside className="hidden xl:block">
          <div className="nexa-card p-4">
            <button type="button" onClick={newChat} className={cn(primaryButton, "w-full")}><Plus className="size-4" /> New conversation</button>
            <div className="mt-5 flex items-center gap-2 text-xs font-extrabold"><History className="size-4" /> Conversation history</div>
            <div className="mt-3 rounded-xl bg-accent p-3"><p className="truncate text-xs font-bold">Current conversation</p><p className="mt-1 text-[10px] text-muted-foreground">{messages.length - 1} new messages</p></div>
            <div className="mt-2 rounded-xl p-3"><p className="text-xs font-semibold">Preparing for a check-up</p><p className="mt-1 text-[10px] text-muted-foreground">Fictional sample history</p></div>
            <div className="rounded-xl p-3"><p className="text-xs font-semibold">Understanding a fever</p><p className="mt-1 text-[10px] text-muted-foreground">Fictional sample history</p></div>
          </div>
        </aside>

        <section className="nexa-card flex min-h-[680px] min-w-0 flex-col overflow-hidden">
          <div className="border-b border-border p-4 sm:px-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3"><div className="relative grid size-10 place-items-center rounded-xl bg-navy text-navy-foreground"><Bot className="size-5" /><span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-card bg-teal" /></div><div><h2 className="text-sm font-extrabold">Nexa Assistant</h2><p className="text-[10px] text-muted-foreground">Educational demo • Always available</p></div></div>
              <button type="button" onClick={newChat} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary xl:hidden" aria-label="Start new conversation"><Plus className="size-5" /></button>
            </div>
            <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
              <Languages className="size-4 shrink-0 text-muted-foreground" />
              {languages.map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} aria-pressed={language === item} className={cn("shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors", language === item ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary")}>{language}</button>)}
            </div>
          </div>

          <div className="nexa-scrollbar flex-1 space-y-5 overflow-y-auto p-4 sm:p-5" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={cn("flex gap-2.5", message.role === "user" && "justify-end")}>
                {message.role === "assistant" && <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><Sparkles className="size-4" /></span>}
                <div className={cn("max-w-[85%]", message.role === "user" && "text-right")}>
                  <div className={cn("rounded-2xl px-4 py-3 text-left text-[13px] leading-6", message.role === "assistant" ? "rounded-tl-sm bg-secondary text-secondary-foreground" : "rounded-tr-sm bg-primary text-primary-foreground", message.urgent && "border border-destructive/30 bg-danger-soft text-destructive")}>
                    {message.content}
                  </div>
                  {message.role === "assistant" && <button type="button" onClick={() => speak(message)} className="mt-1.5 inline-flex items-center gap-1.5 px-1 text-[10px] font-bold text-muted-foreground hover:text-accent-foreground">{speakingId === message.id ? <Square className="size-3" /> : <Volume2 className="size-3" />}{speakingId === message.id ? "Stop speaking" : "Listen"}</button>}
                </div>
                {message.role === "user" && <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><User className="size-4" /></span>}
              </div>
            ))}
            {thinking && <div className="flex gap-2.5"><span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground"><Sparkles className="size-4" /></span><div className="rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-accent-foreground"><LoadingDots label="Preparing a demonstration response" /></div></div>}
            <div ref={chatEnd} />
          </div>

          <div className="border-t border-border bg-card p-3 sm:p-4">
            {!reply && messages.length === 1 && <div className="mb-3 flex gap-2 overflow-x-auto pb-1">{prompts.map((prompt) => <button key={prompt} type="button" onClick={() => sendMessage(prompt)} className="shrink-0 rounded-full border bg-secondary px-3 py-2 text-[10px] font-semibold text-secondary-foreground hover:bg-accent">{prompt}</button>)}</div>}
            {reply && reply.followUps.length > 0 && <div className="mb-3 flex gap-2 overflow-x-auto pb-1">{reply.followUps.map((prompt) => <button key={prompt} type="button" onClick={() => sendMessage(prompt)} className="shrink-0 rounded-full border bg-accent px-3 py-2 text-[10px] font-bold text-accent-foreground">{prompt}</button>)}</div>}
            {notice && <p className="mb-2 text-[11px] text-muted-foreground" role="status">{notice}</p>}
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <label htmlFor="assistant-input" className="sr-only">Ask a general health question</label>
              <textarea id="assistant-input" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(input); }
              }} placeholder="Ask a general health question…" rows={1} className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-input bg-background px-3.5 py-3 text-sm outline-hidden placeholder:text-muted-foreground focus:border-teal" />
              <button type="button" onClick={toggleListening} aria-label={listening ? "Stop voice input" : "Start voice input"} className={cn("grid size-11 shrink-0 place-items-center rounded-xl border transition-colors", listening ? "border-destructive bg-danger-soft text-destructive" : "bg-secondary text-secondary-foreground hover:bg-accent")}>{listening ? <MicOff className="size-5" /> : <Mic className="size-5" />}</button>
              <button type="submit" disabled={!input.trim() || thinking} aria-label="Send message" className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-40"><Send className="size-4" /></button>
            </form>
            <p className="mt-2 text-center text-[9px] text-muted-foreground">General education only • Voice input {speechSupported ? "supported by this browser" : "not supported by this browser"}</p>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="nexa-card p-5">
            <div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Consultation summary</h2><DemoBadge>Auto demo</DemoBadge></div>
            {reply ? <div className="mt-4 space-y-3">{reply.summary.map((item) => <div key={item} className="flex gap-2.5 text-xs leading-5 text-muted-foreground"><Check className={cn("mt-0.5 size-4 shrink-0 text-accent-foreground", reply.urgent && "text-destructive")} />{item}</div>)}<p className="border-t border-border pt-3 text-[10px] leading-4 text-muted-foreground">This structured summary is generated from demonstration rules, not a clinical assessment.</p></div> : <div className="mt-4 rounded-2xl bg-secondary p-4 text-center"><Clock3 className="mx-auto size-6 text-muted-foreground" /><p className="mt-2 text-xs leading-5 text-muted-foreground">Ask a question to see a structured summary here.</p></div>}
          </section>
          <section className="rounded-2xl border border-destructive/20 bg-danger-soft p-4"><div className="flex gap-2 text-xs font-extrabold text-destructive"><AlertTriangle className="size-4" /> Emergency symptoms?</div><p className="mt-2 text-[11px] leading-5 text-destructive/75">For chest pain, severe breathing difficulty, major bleeding or loss of consciousness, contact emergency services now.</p><Link to="/emergency" className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-destructive">Open SOS guidance <ChevronRight className="size-3" /></Link></section>
          <div className="flex gap-2.5 px-2 text-[10px] leading-4 text-muted-foreground"><ShieldCheck className="size-4 shrink-0" /> Do not enter names, addresses or other real patient information in this public demo.</div>
        </aside>
      </div>
    </div>
  );
}
