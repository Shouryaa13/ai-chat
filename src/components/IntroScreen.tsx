"use client";
import React, { useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const particlesInit = async (engine: any) => {
  if (engine) await loadFull(engine);
};

type Props = { onStart: () => void };

const TITLE_LINES = ["AI CELEBRITY", "ARENA", "START YOUR GUESS"];

export default function IntroScreen({ onStart }: Props) {
  const split = (t: string) => t.split("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.055, delayChildren: 0.15 } },
    exit: { opacity: 0, transition: { duration: 0.6 } },
  };

  const char: Variants = {
    hidden: { y: 20, opacity: 0, rotateX: 35, scale: 0.94, filter: "blur(2px)" },
    show: {
      y: 0, opacity: 1, rotateX: 0, scale: 1, filter: "blur(0px)",
      transition: { type: "spring", stiffness: 800, damping: 28 },
    },
    exit: { y: -10, opacity: 0, scale: 0.96, transition: { duration: 0.35 } },
  };

  const buttonTap = { scale: 0.96 };

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        initial="hidden"
        animate="show"
        exit="exit"
        variants={container}
        className="relative h-screen w-full overflow-hidden bg-[#06070A] text-white"
        style={{ perspective: 1600 }}
      >
        {/* Deep nebula + beams */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 0.92 }}
          transition={{ duration: 1.1 }}
          style={{
            background: `
              radial-gradient(1100px 560px at 12% 14%, rgba(0,229,255,0.14) 0%, transparent 60%),
              radial-gradient(900px 520px at 80% 18%, rgba(124,77,255,0.16) 0%, transparent 60%),
              radial-gradient(820px 620px at 50% 88%, rgba(255,41,101,0.14) 0%, transparent 60%)
            `,
            mixBlendMode: "screen",
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-1/3 top-[-10%] h-[140%] w-[80%] rotate-12 opacity-[0.06]"
          initial={{ x: -40 }}
          animate={{ x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.36) 10%, transparent 16%)",
            backgroundSize: "26px 100%",
            filter: "blur(1px)",
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-1/3 top-[-10%] h-[140%] w-[80%] -rotate-12 opacity-[0.05]"
          initial={{ x: 40 }}
          animate={{ x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 10%, transparent 16%)",
            backgroundSize: "28px 100%",
            filter: "blur(1px)",
          }}
        />

        {/* Warp grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            transform: "translateZ(-200px) scale(1.05)",
          }}
        />

        {/* Particles */}
        <Particles
          id="intro-particles"
          init={particlesInit}
          options={{
            background: { color: "#00000000" },
            fpsLimit: 60,
            detectRetina: true,
            particles: {
              number: { value: 75, density: { enable: true, area: 800 } },
              color: { value: ["#00e5ff", "#7c4dff", "#ff2965", "#ffffff"] },
              shape: { type: ["circle"] },
              opacity: { value: 0.6, random: { enable: true, minimumValue: 0.2 } },
              size: { value: 2.4, random: { enable: true, minimumValue: 0.6 } },
              move: { enable: true, speed: 1.2, outModes: { default: "out" } },
              links: { enable: true, distance: 140, opacity: 0.16, color: "#7c4dff", width: 1 },
            },
            interactivity: {
              events: { onHover: { enable: true, mode: "repulse" }, onClick: { enable: true, mode: "push" } },
              modes: { repulse: { distance: 120 }, push: { quantity: 2 } },
            },
          }}
          className="absolute inset-0"
        />

        {/* Center content */}
        <div className="relative z-20 flex h-full w-full items-center justify-center px-4">
          {/* Glass panel */}
          <div
            className="relative mx-auto flex w-full max-w-[640px] flex-col items-center justify-center overflow-hidden rounded-3xl px-8 py-10"
            style={{
              background: "linear-gradient(180deg, rgba(25,0,45,0.55), rgba(10,0,22,0.45))",
              border: "1.25px solid rgba(124,77,255,0.18)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              boxShadow: "0 14px 62px rgba(10,0,40,0.7), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Neon rim */}
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{
                boxShadow:
                  "0 0 36px 6px rgba(124,77,255,0.14), 0 0 88px 12px rgba(0,229,255,0.08)",
              }}
            />

            {/* Logo chip */}
            <div className="mb-6 flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-2xl ring-1 ring-white/20"
                style={{
                  background:
                    "conic-gradient(from 0deg, #00e5ff, #7c4dff, #ff2965, #00e5ff)",
                  boxShadow: "0 0 26px rgba(124,77,255,0.6)",
                }}
              />
              <div className="text-sm text-white/70">Cinematic AI Experience</div>
            </div>

            {/* Titles */}
            <div className="mb-5 flex flex-col items-center gap-2 select-none">
              {TITLE_LINES.map((line, idx) => (
                <motion.h2
                  key={line}
                  className={
                    idx === 0
                      ? "text-center text-5xl font-extrabold tracking-[0.16em]"
                      : idx === 1
                      ? "text-center text-3xl font-extrabold tracking-[0.24em]"
                      : "text-center text-base font-semibold tracking-[0.3em]"
                  }
                  style={{ lineHeight: 1, textShadow: "0 2px 22px rgba(124,77,255,0.55)" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.16, duration: 0.6, type: "spring", stiffness: 120 }}
                >
                  <motion.span variants={container} initial="hidden" animate="show" style={{ display: "inline-block" }}>
                    {split(line).map((ch, i) => (
                      <motion.span
                        key={`${line}-${i}`}
                        variants={char}
                        style={{
                          display: "inline-block",
                          whiteSpace: "pre",
                          paddingInline: ch === " " ? 4 : 0,
                          WebkitTextStroke: idx < 2 ? "0.6px rgba(255,255,255,0.25)" : "0px transparent",
                        }}
                      >
                        <span
                          style={{
                            textShadow:
                              "0 2px 18px rgba(124,77,255,0.6), 0 0 40px rgba(0,229,255,0.12)",
                          }}
                        >
                          {ch}
                        </span>
                      </motion.span>
                    ))}
                  </motion.span>
                </motion.h2>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.95, y: 0 }}
              transition={{ delay: 0.85, duration: 0.55 }}
              className="mb-7 px-6 text-center text-sm md:text-base text-white/85"
              style={{ textShadow: "0 1px 8px rgba(124,77,255,0.18)" }}
            >
              Guess the AI‑generated celebrity. Enter the arena—rise to the legend.
            </motion.p>

            {/* Start button */}
            <motion.button
              whileTap={buttonTap}
              whileHover={{ scale: 1.04 }}
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.45, type: "spring", stiffness: 180 }}
              onClick={onStart}
              className="relative z-30 rounded-2xl px-9 py-3 text-xl md:text-2xl font-extrabold tracking-wide uppercase"
              style={{
                background: "linear-gradient(90deg, #00e5ff 0%, #7c4dff 50%, #ff2965 100%)",
                color: "#06070A",
                boxShadow:
                  "0 10px 44px rgba(124,77,255,0.28), 0 2px 12px rgba(255,255,255,0.06)",
                border: "none",
                cursor: "pointer",
              }}
            >
              <span className="relative z-10">Start</span>
              {/* Shine sweep */}
              <span
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-20"
                style={{
                  background: "radial-gradient(160px 60px at 50% 50%, #ffffff 0%, transparent 60%)",
                }}
              />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
