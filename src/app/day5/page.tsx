"use client";
import { useState } from "react";
import Image from "next/image";

type Message = {
  role: "user" | "bot";
  content: string;
  time: string;
};

export default function Day5() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString(),
    };

    setHistory((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const botMessage: Message = {
        role: "bot",
        content: "Imagination is more important than knowledge. 🚀",
        time: new Date().toLocaleTimeString(),
      };
      setHistory((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="flex items-center gap-3 bg-gray-800 p-4 shadow-md">
        <Image
          src="/albert.png" // 👈 Day 5 image (Albert Einstein)
          alt="Einstein"
          width={40}
          height={40}
          className="rounded-full"
        />
        <h1 className="text-lg font-bold">Albert Einstein - Day 5</h1>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {history.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl text-sm shadow-md ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-gray-700 text-gray-200 rounded-bl-none"
              }`}
            >
              <p>{msg.content}</p>
              <span className="block text-[10px] text-gray-400 mt-1">
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 text-sm animate-pulse">Einstein is typing...</div>
        )}
      </div>

      {/* Input */}
      <div className="flex p-3 bg-gray-800">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg bg-gray-700 text-white outline-none"
          placeholder="Ask something..."
        />
        <button
          onClick={handleSend}
          className="ml-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
