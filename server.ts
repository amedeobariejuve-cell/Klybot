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

const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-3.8-flash';
const BUSY_SERVERS_MESSAGE =
  'I server AI sono momentaneamente molto occupati, riprova tra qualche secondo (nessun credito è stato scalato)';

function isOverloadOrRateLimit(err: any): boolean {
  if (!err) return false;
  const status = err.status || err.statusCode || err.response?.status;
  if (status === 503 || status === 429) return true;

  const msg = (err.message || '').toLowerCase();
  const name = (err.name || '').toLowerCase();

  return (
    status === 503 ||
    status === 429 ||
    name.includes('resourceexhausted') ||
    msg.includes('503') ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('unavailable') ||
    msg.includes('overloaded') ||
    msg.includes('high demand') ||
    msg.includes('rate limit') ||
    msg.includes('quota')
  );
}

function cleanHtmlOutput(text: string): string {
  let rawHtml = (text || '').trim();
  if (rawHtml.startsWith('```html')) {
    rawHtml = rawHtml.replace(/^```html\n?/i, '').replace(/\n?```$/i, '');
  } else if (rawHtml.startsWith('```')) {
    rawHtml = rawHtml.replace(/^```\n?/i, '').replace(/\n?```$/i, '');
  }
  return rawHtml.trim();
}

async function callGemini(modelName: string, contents: any[], systemInstruction: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: modelName,
    contents,
    config: {
      systemInstruction,
    },
  });

  return response.text || response.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

// API Routes
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, conversationHistory = [], image } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured. Please set your API key in Settings > Secrets.',
      });
    }

    const systemInstruction = `You are an expert AI web designer and full-stack developer. 
Generate a complete, modern, stunning, responsive single-file HTML website based on the user's instructions.
CRITICAL REQUIREMENTS FOR INTERACTIVITY & FUNCTIONALITY:
1. Universal Interactivity: The generated website must be 100% interactive and fully functional on the client-side.
2. Data Entry & CRUD (Announcements, Posts, Tasks, E-commerce Carts, Notes, etc.): If the user requests any form of data management, forms, lists, or interactive items, write complete vanilla JavaScript logic with persistent storage via \`localStorage\`. Pre-populate the page with 4-6 realistic, beautiful example items so the app is immediately usable and populated on load.
3. Dashboards & Analytics: If the user requests a dashboard, analytics, or stats, automatically include Chart.js via CDN (<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>) and render real, beautiful interactive charts (line, bar, doughnut) with realistic data.
44. Tools, Calculators & Games: If the user requests a tool, calculator, quiz, or game, write the ENTIRE working JavaScript logic. No empty buttons, no placeholder alert('TODO'), no fake functions. Everything must work out-of-the-box.
5. Styling & Assets: Return ONLY pure HTML code (no markdown code blocks like \`\`\`html). Include Tailwind CSS via CDN (<script src="https://cdn.tailwindcss.com"></script>) with default modern dark styling (e.g. bg-slate-950 text-slate-100). Include Lucide icons (<script src="https://unpkg.com/lucide@latest"></script> or SVG icons). Use high-quality Unsplash images for photography/avatars/products.`;

    const contents: any[] = [];

    // Prior conversation history
    if (conversationHistory && conversationHistory.length > 0) {
      for (const turn of conversationHistory) {
        if (turn.role === 'user' && turn.text) {
          contents.push({
            role: 'user',
            parts: [{ text: turn.text }],
          });
        } else if (turn.role === 'assistant' && turn.html) {
          contents.push({
            role: 'model',
            parts: [{ text: turn.html }],
          });
        }
      }
    }

    // Current turn
    const currentParts: any[] = [];
    if (image && image.data) {
      const base64Data = image.data.includes(';base64,')
        ? image.data.split(';base64,')[1]
        : image.data;
      currentParts.push({
        inlineData: {
          mimeType: image.mime_type || 'image/png',
          data: base64Data,
        },
      });
    }
    currentParts.push({ text: prompt });

    contents.push({
      role: 'user',
      parts: currentParts,
    });

    let rawHtml = '';

    // Primary attempt: gemini-3.5-flash-lite
    try {
      console.log(`[Gemini] Attempting primary model: ${PRIMARY_MODEL}`);
      rawHtml = await callGemini(PRIMARY_MODEL, contents, systemInstruction);
    } catch (primaryError: any) {
      console.warn(`[Gemini] Primary model (${PRIMARY_MODEL}) failed:`, primaryError?.message || primaryError);

      if (isOverloadOrRateLimit(primaryError)) {
        console.log(`[Gemini] Overload/RateLimit detected (503/429). Waiting 2s before fallback to ${FALLBACK_MODEL}...`);
        await new Promise((resolve) => setTimeout(resolve, 2000));

        try {
          console.log(`[Gemini] Attempting fallback model: ${FALLBACK_MODEL}`);
          rawHtml = await callGemini(FALLBACK_MODEL, contents, systemInstruction);
        } catch (fallbackError: any) {
          console.error(`[Gemini] Fallback model (${FALLBACK_MODEL}) also failed:`, fallbackError?.message || fallbackError);
          return res.status(503).json({ error: BUSY_SERVERS_MESSAGE });
        }
      } else {
        // Retry with fallback after 2 seconds for any other transient error
        console.log(`[Gemini] Retrying with fallback model ${FALLBACK_MODEL} after 2s...`);
        await new Promise((resolve) => setTimeout(resolve, 2000));

        try {
          rawHtml = await callGemini(FALLBACK_MODEL, contents, systemInstruction);
        } catch (fallbackError: any) {
          console.error(`[Gemini] Fallback model (${FALLBACK_MODEL}) failed:`, fallbackError?.message || fallbackError);
          if (isOverloadOrRateLimit(fallbackError) || isOverloadOrRateLimit(primaryError)) {
            return res.status(503).json({ error: BUSY_SERVERS_MESSAGE });
          }
          return res.status(500).json({ error: fallbackError?.message || BUSY_SERVERS_MESSAGE });
        }
      }
    }

    const cleanedHtml = cleanHtmlOutput(rawHtml);
    return res.json({ html: cleanedHtml });
  } catch (error: any) {
    console.error('Unhandled Gemini Generation Error:', error);
    if (isOverloadOrRateLimit(error)) {
      return res.status(503).json({ error: BUSY_SERVERS_MESSAGE });
    }
    return res.status(500).json({ error: error?.message || 'Failed to generate website' });
  }
});

const mediaBetaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  apiVersion: 'v1beta',
  httpOptions: { timeout: 300_000, headers: { 'User-Agent': 'aistudio-build' } },
});

app.post('/api/animate-video', async (req, res) => {
  try {
    const { image, prompt } = req.body;

    if (!image || !image.data) {
      return res.status(400).json({ error: 'È richiesta un\'immagine di riferimento o uno screenshot.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY non configurata.' });
    }

    const videoPrompt =
      prompt ||
      'Anima questa interfaccia web con uno zoom fluido iniziale, scorrimento verticale dei contenuti e interazione interattiva sui pulsanti';

    const base64Data = image.data.includes(';base64,')
      ? image.data.split(';base64,')[1]
      : image.data;

    console.log('[Omni Flash Video] Generating 8s 720p 9:16 video with gemini-omni-1.2-flash...');

    const interaction = await mediaBetaAi.interactions.create(
      {
        model: 'gemini-omni-1.2-flash',
        input: [
          {
            type: 'image',
            mime_type: image.mime_type || 'image/png',
            data: base64Data,
          },
          {
            type: 'text',
            text: videoPrompt,
          },
        ],
        store: false,
        stream: false,
        response_format: {
          type: 'video',
          aspect_ratio: '9:16',
          duration: '8s',
          resolution: '720p',
        },
      },
      { timeout: 300_000 }
    );

    const videoPart = interaction.output_video;
    let videoBuffer: Buffer;

    if (videoPart?.data) {
      videoBuffer = Buffer.from(videoPart.data, 'base64');
    } else if (videoPart?.uri) {
      const parsedUri = new URL(videoPart.uri);
      if (
        parsedUri.protocol !== 'https:' ||
        parsedUri.hostname !== 'generativelanguage.googleapis.com'
      ) {
        throw new Error(`Unexpected video output host: ${parsedUri.origin}`);
      }
      const upstream = await fetch(parsedUri, {
        headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY ?? '' },
      });
      if (!upstream.ok) {
        throw new Error(`Video download failed: HTTP ${upstream.status}`);
      }
      videoBuffer = Buffer.from(await upstream.arrayBuffer());
    } else {
      throw new Error(`Nessun video restituito da Gemini Omni Flash (stato: ${interaction.status ?? 'unknown'})`);
    }

    const videoBase64 = videoBuffer.toString('base64');
    return res.json({ videoUrl: `data:video/mp4;base64,${videoBase64}` });
  } catch (error: any) {
    console.error('Omni Flash Video Generation Error:', error);
    return res.status(500).json({ error: error?.message || 'Errore durante l\'animazione video dello screenshot' });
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
  setupServer().catch((err) => console.error('Error setting up server middleware:', err));
});
