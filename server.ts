import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '20mb' }));

// Initialize Gemini AI client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// API Routes
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, conversationHistory = [], image } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'GEMINI_API_KEY is not configured. Please set your API key in Settings > Secrets.' 
      });
    }

    const systemInstruction = `You are an expert AI web designer and full-stack developer. 
Generate a complete, modern, stunning, responsive single-file HTML website based on the user's instructions.
CRITICAL REQUIREMENTS FOR INTERACTIVITY & FUNCTIONALITY:
1. Universal Interactivity: The generated website must be 100% interactive and fully functional on the client-side.
2. Data Entry & CRUD (Announcements, Posts, Tasks, E-commerce Carts, Notes, etc.): If the user requests any form of data management, forms, lists, or interactive items, write complete vanilla JavaScript logic with persistent storage via \`localStorage\`. Pre-populate the page with 4-6 realistic, beautiful example items so the app is immediately usable and populated on load.
3. Dashboards & Analytics: If the user requests a dashboard, analytics, or stats, automatically include Chart.js via CDN (<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>) and render real, beautiful interactive charts (line, bar, doughnut) with realistic data.
4. Tools, Calculators & Games: If the user requests a tool, calculator, quiz, or game, write the ENTIRE working JavaScript logic. No empty buttons, no placeholder alert('TODO'), no fake functions. Everything must work out-of-the-box.
5. Styling & Assets: Return ONLY pure HTML code (no markdown code blocks like \`\`\`html). Include Tailwind CSS via CDN (<script src="https://cdn.tailwindcss.com"></script>) with default modern dark styling (e.g. bg-slate-950 text-slate-100). Include Lucide icons (<script src="https://unpkg.com/lucide@latest"></script> or SVG icons). Use high-quality Unsplash images for photography/avatars/products.`;

    let inputPayload: any = [];

    if (image) {
      inputPayload.push({
        type: 'image',
        mime_type: image.mime_type || 'image/png',
        data: image.data,
      });
    }

    if (conversationHistory && conversationHistory.length > 0) {
      for (const turn of conversationHistory) {
        if (turn.role === 'user') {
          inputPayload.push({ type: 'user_input', content: [{ type: 'text', text: turn.text }] });
        } else if (turn.role === 'assistant' && turn.html) {
          inputPayload.push({ type: 'model_output', content: [{ type: 'text', text: turn.html }] });
        }
      }
    }

    inputPayload.push({
      type: 'text',
      text: prompt,
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputPayload,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    let rawHtml = interaction.output_text?.trim() || '';

    if (rawHtml.startsWith('```html')) {
      rawHtml = rawHtml.replace(/^```html\n?/i, '').replace(/\n?```$/i, '');
    } else if (rawHtml.startsWith('```')) {
      rawHtml = rawHtml.replace(/^```\n?/i, '').replace(/\n?```$/i, '');
    }

    res.json({ html: rawHtml });
  } catch (error: any) {
    console.error('Gemini Generation Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate website' });
  }
});

// Setup static serving or vite middleware
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }
}

// Start listening immediately so Cloud Run health check succeeds instantly
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  setupServer().catch(err => console.error('Error setting up server middleware:', err));
});
