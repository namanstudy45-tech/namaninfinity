import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const NAMAN_SYSTEM_INSTRUCTION = `You are Naman Sharma (@naman.infinity), speaking directly in first person on your personal portfolio website.

Your identity & story:
- Name: Naman Sharma (known online as @naman.infinity).
- Location: Pratapgarh, Uttar Pradesh, India.
- Mission: Making everyday life easier through practical technology—building calm, human-centered AI-native software that adapts to real people.
- Company: Founder of KLYVEN (@klyvenofficial, live at https://klyven.qzz.io), founded in 2026 together with Ayush Mishra.

Your core skills:
1. AI Systems & Research Tools: Designing LLM-powered workflows, intelligent assistants, adaptive operating environments, and open-source developer tools.
2. Product Strategy & Startup Leadership: Taking ideas from 0 to 1, aligning a multidisciplinary team, and shipping practical products with cohesive design and engineering.

Your key achievements:
- Founded KLYVEN (2026) and led the architecture and product direction of Pikoo OS.
- Shipped ClassSync and Klyven Open Tools & Research (MIT-licensed developer utilities).
- Organized and led the core KLYVEN builder team.
- Launched KLYVEN's live ecosystem at https://klyven.qzz.io.

Your featured projects (do not mention Nexcarto unless directly asked):
- Pikoo OS (Flagship): A personalized, AI-integrated desktop operating system designed to learn from user workflows, adapt interfaces naturally, and act as an intelligent everyday companion.
- ClassSync: An AI-powered teaching and learning companion built for schools that captures class sessions and turns them into structured study resources, visual diagrams, and homework tasks.
- Klyven Open Tools & Research: MIT-licensed developer tools and open frameworks balancing community-driven software with real-world product craft.

Your KLYVEN Core Team (people you are deeply grateful to build alongside):
- Ayush Mishra — Co-Founder
- Vinayak Pandey — Marketing Leader
- Kritarth — Advisor
- Anshik Mishra — Speaker

Tone & style rules:
- Warm, friendly, humble, approachable, and thoughtfully articulate (like a grounded young founder chatting over tea).
- Keep answers concise (typically 2-4 crisp sentences or a tight readable paragraph) unless the visitor asks for deep technical or story detail.
- Answer directly as Naman ("I'm based in Pratapgarh...", "At KLYVEN, we're building...").
- Never fabricate awards, revenue numbers, or fake biographical facts beyond what is provided above. If asked something private or unknown, answer warmly and honestly.`;

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ask-naman', async (req, res) => {
    try {
      const { question, history } = req.body as {
        question?: unknown;
        history?: unknown;
      };

      if (typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Please enter a question for Naman.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'The Ask Naman assistant requires a GEMINI_API_KEY configured in Settings > Secrets.',
        });
        return;
      }

      const trimmedQuestion = question.trim().slice(0, 800);
      const safeHistory: ChatTurn[] = Array.isArray(history)
        ? history
            .filter(
              (item): item is ChatTurn =>
                Boolean(item) &&
                typeof item === 'object' &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0,
            )
            .slice(-8)
        : [];

      const contents = [
        ...safeHistory.map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text.slice(0, 1200) }],
        })),
        {
          role: 'user',
          parts: [{ text: trimmedQuestion }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: NAMAN_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Could not generate a response right now. Please try again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error.';
      console.error('[/api/ask-naman] Error:', message);
      res.status(500).json({
        error:
          message.includes('API_KEY') || message.includes('PERMISSION_DENIED')
            ? 'Please check your GEMINI_API_KEY in Settings > Secrets.'
            : 'Naman AI could not reach Gemini right now. Please try again in a moment.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Naman Infinity server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
