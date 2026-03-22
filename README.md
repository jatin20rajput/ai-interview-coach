# 🚀 AI Interview Coach

An interactive AI-powered interview simulation platform that helps users
prepare for technical and behavioral interviews through real-time
conversation, evaluation, and feedback.

------------------------------------------------------------------------

## 🧠 What I Built

I built a **mode-based AI interviewer system** that simulates real
interview scenarios across:

-   👨‍💻 DSA Interviews\
-   🤖 Machine Learning Interviews\
-   💬 Behavioral Interviews

The system adapts dynamically to user responses and provides:

-   Context-aware follow-up questions\
-   Real-time evaluation (score + improvement)\
-   Strategy-level feedback (how to think better)\
-   Hints and guided learning

------------------------------------------------------------------------

## 🎯 Why I Built This

Most interview prep tools are either:

-   Static (just question lists)\
-   Or generic chatbots

I wanted to build something that:

-   Feels like a **real interviewer**\
-   Maintains **natural conversation flow**\
-   Gives **actionable feedback**, not just answers

------------------------------------------------------------------------

## ⚙️ Tech Stack

-   Frontend: Next.js (App Router), Tailwind CSS\
-   Backend: Next.js API Routes\
-   AI: Groq (LLaMA 3.1)\
-   Deployment: Vercel

------------------------------------------------------------------------

## ✨ Key Features

-   🔄 Continuous interview flow (no dead ends)\
-   🎯 Mode-based interviewer personality\
-   📊 Feedback system (Score + Improvement + Strategy)\
-   💡 Hint system\
-   ⚡ Fast responses (optimized context window)\
-   🎨 Premium UI (glassmorphism + animations)\
-   ⌨️ Multi-line input + Enter to send\
-   🔽 Auto-scroll chat experience

------------------------------------------------------------------------

## 🧠 Interesting Engineering Decisions

-   Built a **hybrid system**:
    -   Prompt engineering + backend logic\
    -   Ensures stable conversation flow
-   Implemented **manual intent handling**:
    -   "next", "continue" → new question\
    -   "solution" → explanation mode
-   Added **fallback evaluation system**:
    -   Ensures feedback is always generated

------------------------------------------------------------------------

## 🚀 Live Demo

👉 https://ai-interview-coach-kohl-one.vercel.app/

------------------------------------------------------------------------

## 📦 Run Locally

git clone https://github.com/jatin20rajput/ai-interview-coach.git
cd ai-interview-coach\
npm install\
npm run dev

------------------------------------------------------------------------

## 🎥 Demo Video

👉 https://www.loom.com/share/ebb82687b01542a3a2264a1bfa349a4b

------------------------------------------------------------------------

## 🙌 Final Thoughts

This project focuses not just on AI integration, but on **product
thinking and user experience**, making it feel like a real-world
interview preparation tool rather than a simple chatbot.
