"use client";

import { useState } from "react";
import Chat from "@/components/Chat";

export default function Home() {
  const [mode, setMode] = useState(null);

  if (!mode) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold">Interview Coach AI 🚀</h1>

        <button onClick={() => setMode("DSA")} className="bg-blue-600 px-6 py-3 rounded-xl">
          DSA Interview
        </button>

        <button onClick={() => setMode("ML")} className="bg-green-600 px-6 py-3 rounded-xl">
          ML Interview
        </button>

        <button onClick={() => setMode("Behavioral")} className="bg-purple-600 px-6 py-3 rounded-xl">
          Behavioral Interview
        </button>
      </div>
    );
  }

  return <Chat mode={mode} />;
}  
