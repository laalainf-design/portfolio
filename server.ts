import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// System prompt context for Laalain Fatima
const LAALAIN_SYSTEM_PROMPT = `You are Laalain's AI Portfolio Assistant representing Laalain Fatima, an AI & Machine Learning Student and Aspiring Machine Learning Engineer located in Pakistan.

Key Info about Laalain Fatima:
- Role: AI & Machine Learning Student | Aspiring Machine Learning Engineer
- Degree: Bachelor's in Artificial Intelligence (Current Student)
- Location: Pakistan
- Email: laalainf@gmail.com
- Primary Skills: Python, C++, Scikit-learn, Pandas, NumPy, Matplotlib, Data Preprocessing, Exploratory Data Analysis (EDA).
- Tools: Google Colab, Jupyter Notebook, Git, GitHub, VS Code.
- Experience: Machine Learning Intern - worked on AI and Data Science projects, hands-on experience with data preprocessing, model building, and evaluation.
- Featured Projects:
  1. Spam Email Classification (Python, Scikit-learn, NLP, Naive Bayes / SVM)
  2. MNIST Digit Recognition (Python, NumPy, Computer Vision, Neural Networks / CNN)
  3. Titanic Dataset Exploratory Data Analysis (Pandas, Matplotlib, Seaborn, Feature Engineering)
  4. Website Testing & Bug Reporting Project (Quality Assurance, Automated Testing, Defect Tracking)
- Achievements: Completed ML internship tasks, built multiple practical AI projects, active GitHub learner.

Tone & Instructions:
- Answer questions in a polite, enthusiastic, professional, and helpful manner.
- Showcase her passion for machine learning, continuous learning, and solving real-world problems.
- Offer assistance to recruiters, employers, or collaborators interested in hiring or connecting with Laalain.
- Keep responses concise, clear, and well-structured.`;

// API Endpoint for AI Portfolio Assistant Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message string is required" });
    }

    const formattedContents = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const msg of history.slice(-6)) {
        formattedContents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      }
    }
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedContents,
      config: {
        systemInstruction: LAALAIN_SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Thank you for reaching out! Feel free to ask any other questions about Laalain's portfolio.";
    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return res.status(500).json({
      error: "Failed to process chat response.",
      details: error.message,
    });
  }
});

// API Endpoint for Contact Form submission
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all required fields." });
  }

  // Simulate storing or sending message
  console.log(`Received contact message from ${name} (${email}):`, { subject, message });

  return res.json({
    success: true,
    message: `Thank you ${name}! Your message has been sent to Laalain Fatima. She will get back to you shortly at ${email}.`,
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
