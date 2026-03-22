"use client";

import { useState, useEffect, useRef } from "react";

export default function Chat({ mode }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ NEW: container ref for reliable scroll
  const containerRef = useRef(null);

  const handleInput = (e) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  // ✅ Welcome message
  useEffect(() => {
    if (messages.length === 0) {
      let welcome = "";

      if (mode === "DSA") {
        welcome =
          "👨‍💻 Hello, I am your DSA interviewer. Let's start your preparation. Which topic would you like to begin with?";
      } else if (mode === "ML") {
        welcome =
          "🤖 Hello, I am your Machine Learning interviewer. Let's begin. What topic would you like to discuss?";
      } else {
        welcome =
          "💬 Hello, I am your Behavioral interviewer. Let's prepare for your interview. Tell me about yourself.";
      }

      setMessages([{ role: "assistant", content: welcome }]);
    }
  }, [mode]);

  // ✅ AUTO SCROLL (FIXED — BEST METHOD)
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input || loading) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages: newMessages, mode }),
    });

    const data = await res.json();

    const updatedMessages = [
      ...newMessages,
      {
        role: "assistant",
        content: data.reply,
        feedback: data.feedback,
      },
    ];

    setMessages(updatedMessages);
    setLoading(false);
  };

  // 💡 HINT
  const getHint = async () => {
    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages, hint: true, mode }),
    });

    const data = await res.json();

    setMessages([
      ...messages,
      {
        role: "assistant",
        content:
          "💡 " +
          (data.hint || "Try breaking the problem into smaller steps."),
      },
    ]);
  };

  return (
    <div className="h-screen flex flex-col text-white bg-[radial-gradient(circle_at_top,_#1f2937,_#020617)]">

      {/* HEADER */}
      <div className="p-4 flex justify-between items-center border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div>
          <h1 className="text-lg font-semibold">{mode} Interview</h1>
          <p className="text-xs text-gray-400">AI-powered mock session</p>
        </div>
      </div>

      {/* CHAT */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.map((msg, i) => (
          <div key={i} className="animate-fadeInUp">
            <div
              className={`p-4 rounded-2xl max-w-xl shadow-lg backdrop-blur-md transition-all duration-300 ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 ml-auto text-white"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {msg.content}
            </div>

            {/* 📊 FEEDBACK */}
            {msg.feedback && (
              <div className="mt-3 p-4 rounded-2xl bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-500/20 backdrop-blur-md">
                <p className="font-semibold">
                  📊 Score: {msg.feedback.score}/10
                </p>

                <p className="text-sm text-gray-300 mt-1">
                  {msg.feedback.improvement}
                </p>

                {msg.feedback.strategy && (
                  <p className="text-sm text-blue-300 mt-1">
                    💡 {msg.feedback.strategy}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="text-gray-400 animate-pulse">
            🤖 Thinking...
          </div>
        )}
      </div>

      {/* INPUT */}
      <div className="p-4 flex gap-2 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <textarea
          value={input}
          onChange={handleInput}
          rows={1}
          placeholder="Type your answer..."
          className="flex-1 p-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 outline-none resize-none focus:ring-2 focus:ring-blue-500 transition"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          className="px-5 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:scale-105 transition-all"
        >
          Send
        </button>

        <button
          onClick={getHint}
          className="px-5 rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-400 text-black hover:scale-105 transition-all"
        >
          💡
        </button>
      </div>
    </div>
  );
}