"use client";
import Image from "next/image";

export default function CelebrityAvatar() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-purple-900 to-black">
      <div className="relative w-64 h-64">
        <Image
          src="/elon_base.png"
          alt="Elon Musk Avatar"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
