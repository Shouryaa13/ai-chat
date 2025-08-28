import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userMessage = body.message || "Hello!";

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(userMessage);
    const reply = result.response.text() || "⚠️ No reply received.";

    return NextResponse.json({ reply });
  } catch (err: unknown) {
    console.error("Gemini API Error:", err);
    return NextResponse.json(
      { reply: "⚠️ Error: Could not get reply." },
      { status: 500 }
    );
  }
}
