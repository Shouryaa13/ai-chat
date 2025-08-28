"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "../components/IntroScreen";

type Message = {
  role: "user" | "bot";
  content: string;
  time: string;
};

const PERSONAS = [
  { name: "Elon Musk", description: "A visionary entrepreneur who dreams of Mars." },
  { name: "Albert Einstein", description: "A genius physicist with deep thoughts." },
  { name: "APJ Abdul Kalam", description: "The Missile Man of India, full of wisdom." },
];

export default function Home() {
  // Core state
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [persona, setPersona] = useState(PERSONAS[0].name);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Speech-to-input (Web Speech API)
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Persist chat + persona
  useEffect(() => {
    const savedHistory = localStorage.getItem("chatHistory");
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    const savedPersona = localStorage.getItem("persona");
    if (savedPersona) setPersona(savedPersona);
  }, []);
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(history));
  }, [history]);
  useEffect(() => {
    localStorage.setItem("persona", persona);
  }, [persona]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history, loading]);
  useEffect(() => {
    const onResize = () =>
      messagesEndRef.current?.scrollIntoView({
        behavior: "instant",
        block: "end" as ScrollLogicalPosition,
      });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Persona accent palette
  const accent = useMemo(() => {
    switch (persona) {
      case "Elon Musk":
        return { from: "#00E5FF", via: "#7C4DFF", to: "#FF2965" };
      case "Albert Einstein":
        return { from: "#00FFA3", via: "#00C2FF", to: "#4D7CFF" };
      case "APJ Abdul Kalam":
        return { from: "#FFD700", via: "#FF8A00", to: "#FF3D00" };
      default:
        return { from: "#7C4DFF", via: "#00E5FF", to: "#FF2965" };
    }
  }, [persona]);

  // Send message
  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage: Message = {
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setHistory((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona, message: userMessage.content }),
      });
      const data = await res.json();
      const botMessage: Message = {
        role: "bot",
        content: data.reply || "⚠️ No reply",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setHistory((prev) => [...prev, botMessage]);
    } catch {
      setHistory((prev) => [
        ...prev,
        {
          role: "bot",
          content: "⚠️ Error: Could not get reply.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setHistory([]);
    localStorage.removeItem("chatHistory");
  };

  // Tiny particle
  const Particle = ({
    delay = 0,
    x = 0,
    y = 0,
    size = 6,
  }: {
    delay?: number;
    x?: number;
    y?: number;
    size?: number;
  }) => (
    <motion.span
      initial={{ opacity: 0, x, y, scale: 0.6 }}
      animate={{ opacity: 0.85, y: y - 14, scale: 1 }}
      transition={{ duration: 4, repeat: Infinity, delay, repeatType: "reverse", ease: "easeInOut" }}
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
        filter: "drop-shadow(0 0 6px rgba(255,255,255,0.25))",
      }}
    />
  );

  // Setup Web Speech API (TypeScript-friendly)
  useEffect(() => {
    const W = window as unknown as {
      SpeechRecognition?: { new (): SpeechRecognition };
      webkitSpeechRecognition?: { new (): SpeechRecognition };
    };
    const Ctor = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!Ctor) {
      recognitionRef.current = null;
      return;
    }

    const rec = new Ctor();
    rec.lang = "en-IN"; // use "hi-IN" for Hindi
    rec.continuous = true;
    rec.interimResults = true;

    rec.onresult = (e: SpeechRecognitionEvent) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        interim += e.results[i][0].transcript;
      }
      setInput(interim.trim());
    };
    rec.onerror = () => {
      try {
        rec.stop();
      } catch {}
      setListening(false);
    };
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
  }, []);

  // Toggle mic
  const toggleMic = () => {
    const rec = recognitionRef.current;
    if (!rec) {
      alert("Speech recognition not supported. Try Chrome/Edge and allow microphone.");
      return;
    }
    if (listening) {
      try {
        rec.stop();
      } catch {}
      setListening(false);
    } else {
      setInput("");
      try {
        rec.start();
        setListening(true);
      } catch {
        // Some engines throw if start called too fast—ignore.
        setListening(true);
      }
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06070A] text-white">
      {/* Deep space base gradient */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 1.2 }}
        style={{
          background: `
            radial-gradient(1200px 600px at 15% 15%, ${accent.from}16 0%, transparent 60%),
            radial-gradient(900px 540px at 82% 18%, ${accent.via}18 0%, transparent 62%),
            radial-gradient(800px 600px at 50% 88%, ${accent.to}16 0%, transparent 60%)
          `,
          mixBlendMode: "screen",
        }}
      />

      {/* Parallax beams */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-1/3 top-[-10%] h-[140%] w-[80%] rotate-12 opacity-[0.08]"
        initial={{ x: -40 }}
        animate={{ x: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 8%, transparent 14%)",
          backgroundSize: "22px 100%",
          filter: "blur(1px)",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-1/3 top-[-10%] h-[140%] w-[80%] -rotate-12 opacity-[0.06]"
        initial={{ x: 40 }}
        animate={{ x: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 10%, transparent 16%)",
          backgroundSize: "26px 100%",
          filter: "blur(1px)",
        }}
      />

      {/* Subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 28 }).map((_, i) => (
          <Particle
            key={i}
            delay={(i % 9) * 0.28}
            x={(i * 67) % 360 - 180}
            y={((i * 83) % 220) - 110}
            size={4 + ((i * 5) % 6)}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="mx-auto max-w-5xl px-4 pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="h-9 w-9 rounded-xl ring-1 ring-white/20"
                style={{
                  background: `conic-gradient(from 0deg, ${accent.from}, ${accent.via}, ${accent.to}, ${accent.from})`,
                  boxShadow: `0 0 26px ${accent.via}66`,
                }}
              />
              <div className="leading-tight">
                <div className="text-xl font-extrabold tracking-tight">AI Celebrity Companion</div>
                <div className="text-xs text-white/60">Cinematic, all‑black, persona‑reactive UI</div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={clearChat}
                className="relative rounded-lg px-3 py-1.5 text-sm text-white bg-red-600 hover:bg-red-700 transition shadow-lg shadow-red-600/30"
              >
                🧹 Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-10"
          >
            <IntroScreen onStart={() => setShowIntro(false)} />
          </motion.div>
        ) : (
          <motion.main
            key="chat"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 pb-16 pt-8 md:grid-cols-[1fr_320px]"
          >
            {/* Chat card */}
            <motion.section
              initial={{ scale: 0.985, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl"
              style={{ boxShadow: `0 6px 42px -10px ${accent.via}90` }}
            >
              {/* glow line */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, ${accent.from}, ${accent.via}, ${accent.to})` }}
              />

              {/* header row */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div
                    className="h-8 w-8 rounded-lg"
                    style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`, boxShadow: `0 0 18px ${accent.to}70` }}
                  />
                  <div>
                    <div className="text-sm font-semibold text-white/90">{persona}</div>
                    <div className="text-[11px] text-white/60">
                      {PERSONAS.find((p) => p.name === persona)?.description}
                    </div>
                  </div>
                </div>

                <select
                  value={persona}
                  onChange={(e) => setPersona(e.target.value)}
                  className="rounded-lg bg-black/40 px-3 py-1.5 text-sm text-white ring-1 ring-white/15 backdrop-blur-md outline-none hover:bg-black/50"
                >
                  {PERSONAS.map((p) => (
                    <option key={p.name} value={p.name} className="bg-[#06070A]">
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* constrained layout: fixed-height scroller + input */}
              <div className="flex h-[68vh] min-h-[420px] flex-col px-3 pb-3">
                <div className="no-scrollbar flex-1 min-h-0 overflow-y-auto space-y-3 px-1 pt-1">
                  {history.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.02 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-gradient-to-tr from-emerald-500 to-emerald-400 text-white shadow-lg shadow-emerald-500/30 rounded-br-none"
                            : "bg-white/8 text-white rounded-bl-none ring-1 ring-white/10 backdrop-blur-md"
                        }`}
                        style={msg.role === "bot" ? { boxShadow: `0 10px 32px -18px ${accent.via}A0` } : undefined}
                      >
                        <p>{msg.content}</p>
                        <div className="mt-1 text-[10px] opacity-70">{msg.time}</div>
                      </div>
                    </motion.div>
                  ))}
                  {loading && (
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-white/80" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-white/70 [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-white/60 [animation-delay:240ms]" />
                      <span className="text-xs">Typing…</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* input + SPEAK button */}
                <div className="mt-3 flex items-stretch gap-2">
                  <button
                    onClick={toggleMic}
                    className={`rounded-xl px-3 text-sm ring-1 ring-white/15 backdrop-blur-md ${
                      listening ? "bg-red-500 text-white" : "bg-black/40 text-white"
                    }`}
                    title="Speak to dictate your message"
                  >
                    {listening ? "Stop" : "🎤 Speak"}
                  </button>

                  <div className="flex flex-1 rounded-xl ring-1 ring-white/15 bg-black/40 backdrop-blur-md">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Speak or type your message…"
                      className="flex-grow rounded-l-xl bg-transparent px-3 py-2 text-sm text-white placeholder-white/40 outline-none"
                    />
                    <button
                      onClick={sendMessage}
                      className="group relative rounded-r-xl px-4 py-2 text-sm text-white"
                      style={{
                        background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                        boxShadow: `0 8px 28px -10px ${accent.to}aa`,
                      }}
                    >
                      <span className="relative z-10">Send</span>
                      <span
                        className="absolute inset-0 -z-0 opacity-0 transition-opacity group-hover:opacity-20"
                        style={{ background: `radial-gradient(120px 40px at 50% 50%, white 0%, transparent 60%)` }}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Persona sidecard */}
            <motion.aside
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-4"
              style={{ boxShadow: `0 6px 42px -10px ${accent.from}90` }}
            >
              <div className="text-sm font-semibold text-white/85 mb-3">Live Persona</div>
              <div className="relative h-44 overflow-hidden rounded-xl ring-1 ring-white/15">
                <motion.div
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `linear-gradient(120deg, ${accent.from}, ${accent.via}, ${accent.to})`,
                    filter: "blur(18px)",
                  }}
                />
                <div className="relative z-10 flex h-full items-end justify-between p-3">
                  <div>
                    <div className="text-white font-bold">{persona}</div>
                    <div className="text-white/70 text-xs max-w-[85%]">
                      {PERSONAS.find((p) => p.name === persona)?.description}
                    </div>
                  </div>
                  <div
                    className="h-10 w-10 rounded-lg ring-1 ring-white/20"
                    style={{ background: `conic-gradient(from 0deg, ${accent.from}, ${accent.via}, ${accent.to})` }}
                  />
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent.from }} />
                  Real‑time responses
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent.via }} />
                  Persona‑aware tone
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent.to }} />
                  Cinematic UI/UX
                </li>
              </ul>
            </motion.aside>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
