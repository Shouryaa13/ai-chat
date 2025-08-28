// src/app/personas/page.tsx
"use client";
import Link from "next/link";
import { PERSONAS } from "@/data/personas";

export default function PersonasPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Choose a Persona</h1>
      <p className="text-gray-600 mb-6">Pick anyone and start chatting.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {PERSONAS.map(p => (
          <Link key={p.id} href={`/chat/${p.id}`}
            className="rounded-xl border p-4 hover:shadow transition flex gap-3 items-center">
            <img src={p.avatar} alt={p.name} className="w-12 h-12 rounded-full" />
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-xs text-blue-600">{p.tag}</div>
              <p className="text-sm text-gray-600 line-clamp-2 mt-1">{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
