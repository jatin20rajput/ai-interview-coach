🚀 AI Interview Coach

An interactive AI-powered interview simulation platform that helps users prepare for technical and behavioral interviews through real-time conversation, evaluation, and feedback.

🧠 What I Built

I built a mode-based AI interviewer system that simulates real interview scenarios across:

👨‍💻 DSA Interviews
🤖 Machine Learning Interviews
💬 Behavioral Interviews

The system adapts dynamically to user responses and provides:

Context-aware follow-up questions
Real-time evaluation (score + improvement)
Strategy-level feedback (how to think better)
Hints and guided learning
🎯 Why I Built This

Most interview prep tools are either:

Static (just questions)
Or generic chatbots

I wanted to build something that:

Feels like a real interviewer
Maintains conversation flow
Gives actionable feedback, not just answers
⚙️ Tech Stack
Frontend: Next.js (App Router), Tailwind CSS
Backend: API routes (Next.js)
AI: Groq (LLaMA 3.1)
Deployment: Vercel
✨ Key Features
🔄 Continuous interview flow (no dead ends)
🎯 Mode-based interviewer personality
📊 Feedback system (Score + Improvement + Strategy)
💡 Hint system
⚡ Fast responses (optimized context window)
🎨 Premium UI (glassmorphism + animations)
⌨️ Multi-line input + Enter to send
🔽 Auto-scroll chat experience
🧠 Interesting Engineering Decisions
Built a hybrid system:
Prompt engineering + backend logic
Ensures stable conversation flow (no AI confusion)
Implemented manual intent handling:
"next", "continue" → forced new question
"solution" → explanation mode
Prevents LLM unpredictability
Added fallback evaluation system:
Ensures feedback is always generated
🚀 Live Demo

👉 [Add your Vercel link here]

📦 Run Locally
git clone <repo-link>
cd project
npm install
npm run dev
🎥 Demo Video

👉 [Add Loom link here]

🙌 Final Thoughts

This project focuses not just on AI integration, but on product thinking + user experience, making it feel like a real-world tool rather than a simple chatbot.