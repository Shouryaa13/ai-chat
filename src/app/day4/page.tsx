"use client";
import { useState } from "react";

// ✅ Chat message type (for chat history)
type Message = {
  role: "user" | "bot";
  content: string;
  time: string;
};

// ✅ Day 4 Component
export default function Day4() {
  const [input, setInput] = useState(""); // for input field
  const [history, setHistory] = useState<Message[]>([]); // stores chat history
  const [loading, setLoading] = useState(false); // loading state

  // ✅ Function to handle send message
  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message to chat
    const userMessage: Message = {
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString(),
    };

    setHistory((prev) => [...prev, userMessage]);
    setInput(""); // clear input field
    setLoading(true);

    // ✅ Mock bot reply (later you can connect OpenAI / Gemini API here)
    setTimeout(() => {
      const botMessage: Message = {
        role: "bot",
        content: "Hello! I'm Dr. A.P.J. Abdul Kalam. Let's talk about dreams, science, and inspiration.",
        time: new Date().toLocaleTimeString(),
      };

      setHistory((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      {/* ✅ Header */}
      <h1 className="text-3xl font-bold mb-6 text-center">Day 4 – A.P.J. Abdul Kalam</h1>

      {/* ✅ Image Section */}
      <div className="mb-6">
        <img
          src="/apj.png" // make sure apj.png is inside /public folder
          alt="APJ Abdul Kalam"
          className="w-64 h-64 object-cover rounded-full shadow-lg"
        />
      </div>

      {/* ✅ Chat History */}
      <div className="w-full max-w-lg bg-gray-900 rounded-lg p-4 mb-4 h-80 overflow-y-auto shadow-lg">
        {history.map((msg, index) => (
          <div
            key={index}
            className={`mb-3 p-2 rounded-lg ${
              msg.role === "user" ? "bg-blue-600 text-right" : "bg-green-600 text-left"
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
