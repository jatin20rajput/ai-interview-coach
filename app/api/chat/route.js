import { groq } from "@/lib/groq";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { messages, hint, mode } = await req.json();

    const lastMessage =
      messages[messages.length - 1]?.content?.toLowerCase() || "";

    const trimmedMessages = messages.slice(-6);

    // 💡 HINT MODE
    if (hint) {
      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `You are a ${mode} interviewer. Give a short helpful hint.`,
          },
          ...trimmedMessages,
        ],
      });

      return NextResponse.json({
        hint:
          completion.choices[0].message.content ||
          "Try breaking the problem into smaller steps.",
      });
    }

    // ✅ HANDLE NEXT / OK
    if (
      lastMessage === "ok" ||
      lastMessage === "okay" ||
      lastMessage.includes("next") ||
      lastMessage.includes("continue")
    ) {
      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `You are a ${mode} interviewer. Ask a NEW question related to ${mode}.`,
          },
        ],
      });

      return NextResponse.json({
        reply: completion.choices[0].message.content,
      });
    }

    // ✅ HANDLE "GIVE SOLUTION"
    if (
      lastMessage.includes("solution") ||
      lastMessage.includes("answer") ||
      lastMessage.includes("i don't know") ||
      lastMessage.includes("dont know")
    ) {
      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `You are a ${mode} interviewer. Provide a clear and correct solution with explanation and approach.`,
          },
          ...trimmedMessages,
        ],
      });

      return NextResponse.json({
        reply: completion.choices[0].message.content,
      });
    }

    // 🎯 MAIN INTERVIEW LOGIC
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are a professional ${mode || "technical"} interviewer.

---

MODES:

1. NORMAL CHAT → respond naturally  
2. INTERVIEW → ask relevant questions  
3. EVALUATION → ALWAYS evaluate answers  
4. FOLLOW-UP → explain concepts  
5. SOLUTION → give full solution when asked  

---

IMPORTANT:
- Always continue conversation
- Be fair in scoring
- Provide helpful guidance

---

FORMAT (IF EVALUATING):

REPLY: <feedback explanation>
SCORE: <number out of 10>
IMPROVEMENT: <what to improve>
STRATEGY: <how to think / approach better>

Otherwise:
Normal conversational response
`,
        },
        ...trimmedMessages,
      ],
    });

    const text = completion.choices[0].message.content;

    const isEvaluation =
      text.toLowerCase().includes("score") ||
      text.toLowerCase().includes("improvement");

    // ✅ FORCE EVALUATION IF USER ANSWERED
    if (!isEvaluation && lastMessage.length > 20) {
      const fallback = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `Evaluate this answer and return:
REPLY:
SCORE:
IMPROVEMENT:
STRATEGY:`,
          },
          { role: "user", content: lastMessage },
        ],
      });

      const fallbackText = fallback.choices[0].message.content;

      const scoreMatch = fallbackText.match(/score[:\-]?\s*(\d+)/i);
      const improvementMatch = fallbackText.match(/improvement[:\-]?\s*(.*)/i);
      const strategyMatch = fallbackText.match(/strategy[:\-]?\s*(.*)/i);

      return NextResponse.json({
        reply: fallbackText.split(/SCORE/i)[0].trim(),
        feedback: {
          score: scoreMatch ? scoreMatch[1] : 7,
          improvement: improvementMatch
            ? improvementMatch[1]
            : "Improve clarity.",
          strategy: strategyMatch
            ? strategyMatch[1]
            : "Break problem into steps before solving.",
        },
      });
    }

    // ✅ NORMAL CHAT
    if (!isEvaluation) {
      return NextResponse.json({
        reply: text,
      });
    }

    // ✅ PARSE RESPONSE
    let reply = text;
    let score = 7;
    let improvement = "Improve clarity.";
    let strategy = "Think step-by-step.";

    try {
      reply = text.split(/SCORE/i)[0].replace(/REPLY[:\-]/i, "").trim();

      const scoreMatch = text.match(/score[:\-]?\s*(\d+)/i);
      const improvementMatch = text.match(/improvement[:\-]?\s*(.*)/i);
      const strategyMatch = text.match(/strategy[:\-]?\s*(.*)/i);

      if (scoreMatch) score = scoreMatch[1];
      if (improvementMatch) improvement = improvementMatch[1];
      if (strategyMatch) strategy = strategyMatch[1];
    } catch (e) {}

    return NextResponse.json({
      reply,
      feedback: {
        score,
        improvement,
        strategy,
      },
    });
  } catch (error) {
    console.error("BACKEND ERROR:", error);

    return NextResponse.json({
      reply:
        "I didn’t fully get that. Could you rephrase or ask for the next question?",
    });
  }
}