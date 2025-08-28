"use client";
import { useState } from "react";
import Image from "next/image";

// ✅ Chat message type (for chat history)
type Message = {
  role: "user" | "bot";
  content: string;
  time: string;
};

export default function Day3() {
  // ✅ Chat states
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ Handle Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString(),
    };

    setHistory((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // ✅ Mock Bot Reply
    setTimeout(() => {
      const botMessage: Message = {
        role: "bot",
        content:
          "Hello! I'm Elon Musk 🚀. Let's talk about Mars, Tesla, and innovation!",
        time: new Date().toLocaleTimeString(),
      };

      setHistory((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      {/* ✅ Header */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Day 3 – Elon Musk
      </h1>

      {/* ✅ Static Elon Musk Image */}
      <Image
        src="/elon_base.png"
        alt="Elon Musk Avatar"
        width={300}
        height={300}
        className="rounded-lg shadow-lg mb-6"
      />

      {/* ✅ Chat History */}
      <div className="w-full max-w-lg bg-gray-900 rounded-lg p-4 mb-4 h-80 overflow-y-auto shadow-lg">
        {history.map((msg, index) => (
          <div
            key={index}
            className={`mb-3 p-2 rounded-lg ${
              msg.role === "user"
                ? "bg-blue-600 text-right"
                : "bg-green-600 text-left"
            }`}
          >
            <p>{msg.content}</p>
            <span className="text-xs opacity-70">{msg.time}</span>
          </div>
        ))}
        {loading && <p className="text-gray-400">Typing...</p>}
      </div>

      {/* ✅ Input Box */}
      <div className="flex w-full max-w-lg">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-1 p-2 rounded-l-lg text-black"
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 px-4 py-2 rounded-r-lg hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}
