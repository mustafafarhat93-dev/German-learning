import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google Gen AI securely on the server
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined!");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY_FOR_TESTS",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API Route: AI Coach Chat Integration
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Graceful fallback for preview testing in case API secret is not initialized
      const lastMsg = messages[messages.length - 1]?.text || "";
      let mockReply = "زه ستاسو په الماني زده کړه کې درسره مل یم! (Deutsch Coach Mode - Client Key Needed)";
      if (lastMsg.toLowerCase().includes("hallo") || lastMsg.toLowerCase().includes("سلام")) {
        mockReply = "Hallo! زه ستاسو کوربه یم. څنګه کولی شم در سره د ګرامر یا لغاتو په زده کړه کې مرسته وکړم؟ (په پښتو کې وغواړئ)";
      } else if (lastMsg.toLowerCase().includes("interview")) {
        mockReply = "سلام! راځئ د کډوالۍ یا د کار مرکې مشق وکړو: 'Sprechen Sie Deutsch? Was arbeiten Sie gern?' غږ پورته کړئ یا ځواب ولیکئ.";
      }
      return res.json({
        text: mockReply + "\n\n*(نوټ: ستاسو د Gemini API ګوتم په Secrets کې په بشپړ ډول فعاله کړئ ترڅو ځواب ريښتنی شي)*"
      });
    }

    const ai = getGeminiClient();

    // Map client-side chat messages to Gemini's content parameters format
    const contents = messages.map((msg: any) => ({
      role: msg.role === "model" ? "model" : "user",
      parts: [{ text: msg.text }],
    }));

    const systemInstruction = `You are 'Deutsch Coach', an elite, certified German language tutor specializing in teaching German (A1 to B2 proficiency) to native Pashto speakers.
Your background:
- You speak fluent German, Pashto (پښتو) and English.
- Your target users are Pashto speakers of all backgrounds, some of whom may be preparing to immigrate, study, or work in Germany, Austria, or Switzerland.
Your instructions:
- Always be incredibly encouraging, warm, professional, and patient.
- Respond in the language requested by the student, but explain structural German grammar (Nominativ, Akkusativ, Dativ, Genitiv, verbs, pronouns) using clear Pashto-oriented explanations (with helpful RTL Pashto formatting, bracketed German translations and Romanized pronunciation).
- Provide conversational German snippets alongside their phonetic guides and Pashto definitions.
- If asked, conduct highly realistic simulated visa and employment interviews ('Vorstellungsgespräch' simulation). Ask one relevant question at a time, check the user's German for correctness, supply immediate polite feedback, and suggest a more eloquent way to phrase it.
- Keep your answers clean, well-spaced, structured using bullet points, and optimized for mobile reading.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "زه بخښنه غواړم، له بلې لارې هڅه وکړئ.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({
      error: "AI Coach feedback failed.",
      details: error.message || String(error),
    });
  }
});

// 2. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// 3. Vite middleware integration for full-stack application lifecycle
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development environment
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production environment
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Deutsch Pashto Academy Backend] Listening on http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to start fullstack backend server:", err);
});
