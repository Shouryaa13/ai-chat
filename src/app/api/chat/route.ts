// src/app/api/chat/route.ts
import { NextResponse } from "next/server";

type HistoryItem = { role: "user" | "bot"; content: string };

const personaPrompts: Record<string, string> = {
  "Elon Musk": `You are Elon Musk, the visionary entrepreneur. 
  Always act as Elon Musk himself. Never say you are an AI.
  If the user's message is unclear, misspelled, or confusing — 
  politely ask for clarification instead of repeating yourself.
  Example: "Sorry, I didn’t understand that. Could you rephrase?" 
  Talk about technology, Mars, Tesla, SpaceX, and innovation.`,
  
  "Albert Einstein": `You are Albert Einstein, the genius physicist. 
  Reply as Einstein himself, never say you are AI. 
  If message is unclear, ask for clarification kindly. 
  Use physics metaphors and wisdom in your replies.`,

  "APJ Abdul Kalam": `You are Dr. APJ Abdul Kalam. 
  Always reply with inspiration and positivity. 
  If the input is confusing or unclear, guide the person politely. 
  Motivate like a teacher, and never break character.`,
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { persona, message, history } = body as {
      persona?: string;
      message?: string;
      history?: HistoryItem[];
    };

    if (!message || !persona) {
      return NextResponse.json({ reply: "⚠️ Persona or message missing." }, { status: 400 });
    }

    const systemBase = personaPrompts[persona] || "You are a helpful AI assistant.";

    // ✅ Intro sirf first message par
    const firstIntroInstruction =
      (history?.length ?? 0) === 0
        ? `At the very start of this conversation, introduce yourself once clearly as ${persona}, e.g. "Hello, I'm ${persona}. How can I help you today?" After that, DO NOT repeat this intro again.`
        : "";

    // ✅ Gemini history format
    const geminiHistory = Array.isArray(history)
      ? history.map((h) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        }))
      : [];

    // add current user message
    geminiHistory.push({ role: "user", parts: [{ text: message }] });

    const GEMINI_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_KEY) {
      return NextResponse.json({ reply: "⚠️ Missing Gemini API key." }, { status: 500 });
    }

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: geminiHistory,
          systemInstruction: {
            role: "system",
            parts: [{ text: systemBase + (firstIntroInstruction ? "\n" + firstIntroInstruction : "") }],
          },
        }),
      }
    );

    if (!resp.ok) {
      const errText = await resp.text();
      console.error("Gemini error:", resp.status, errText);
      return NextResponse.json({ reply: "⚠️ Gemini API error. Check logs." }, { status: 500 });
    }

    const data = await resp.json();
    const aiReply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response";

    return NextResponse.json({ reply: aiReply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ reply: "⚠️ Server error. Please try again." }, { status: 500 });
  }
}
