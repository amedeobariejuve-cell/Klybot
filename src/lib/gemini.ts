import { GoogleGenAI } from '@google/genai';

// Initialize the official Gemini SDK directly in the frontend
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const PRIMARY_MODEL = 'gemini-2.5-flash';
const FALLBACK_MODEL = 'gemini-3.8-flash';
const BUSY_SERVERS_MESSAGE =
  'I server AI sono momentaneamente molto occupati, riprova tra qualche secondo (nessun credito è stato scalato)';

function isOverloadOr503(err: any): boolean {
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

const systemInstruction = `You are an expert AI web designer and full-stack developer. 
Generate a complete, modern, stunning, responsive single-file HTML website based on the user's instructions.
CRITICAL REQUIREMENTS FOR INTERACTIVITY & FUNCTIONALITY:
1. Universal Interactivity: The generated website must be 100% interactive and fully functional on the client-side.
2. Data Entry & CRUD (Announcements, Posts, Tasks, E-commerce Carts, Notes, etc.): If the user requests any form of data management, forms, lists, or interactive items, write complete vanilla JavaScript logic with persistent storage via \`localStorage\`. Pre-populate the page with 4-6 realistic, beautiful example items so the app is immediately usable and populated on load.
3. Dashboards & Analytics: If the user requests a dashboard, analytics, or stats, automatically include Chart.js via CDN (<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>) and render real, beautiful interactive charts (line, bar, doughnut) with realistic data.
4. Tools, Calculators & Games: If the user requests a tool, calculator, quiz, or game, write the ENTIRE working JavaScript logic. No empty buttons, no placeholder alert('TODO'), no fake functions. Everything must work out-of-the-box.
5. Styling & Assets: Return ONLY pure HTML code (no markdown code blocks like \`\`\`html). Include Tailwind CSS via CDN (<script src="https://cdn.tailwindcss.com"></script>) with default modern dark styling (e.g. bg-slate-950 text-slate-100). Include Lucide icons (<script src="https://unpkg.com/lucide@latest"></script> or SVG icons). Use high-quality Unsplash images for photography/avatars/products.`;

async function callGeminiModel(modelName: string, contents: any[]): Promise<string> {
  const response = await ai.models.generateContent({
    model: modelName,
    contents,
    config: {
      systemInstruction,
    },
  });

  return response.text || response.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

export async function generateWebsiteClient(
  prompt: string,
  conversationHistory: any[] = [],
  image?: { data: string; mime_type: string }
): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('Chiave API GEMINI_API_KEY non trovata. Assicurati di aver impostato la variabile GEMINI_API_KEY su Vercel.');
  }

  const contents: any[] = [];

  // Conversation history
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

  // Current turn parts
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

  // 1. Primary model: gemini-2.5-flash
  try {
    console.log(`[Gemini Frontend] Calling primary model: ${PRIMARY_MODEL}`);
    rawHtml = await callGeminiModel(PRIMARY_MODEL, contents);
  } catch (primaryError: any) {
    console.warn(`[Gemini Frontend] Primary model (${PRIMARY_MODEL}) failed:`, primaryError);

    // If 503 or overload, retry with fallback model: gemini-3.8-flash after 2s
    if (isOverloadOr503(primaryError)) {
      console.log(`[Gemini Frontend] 503 / overload detected. Waiting 2s before fallback to ${FALLBACK_MODEL}...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      try {
        console.log(`[Gemini Frontend] Calling fallback model: ${FALLBACK_MODEL}`);
        rawHtml = await callGeminiModel(FALLBACK_MODEL, contents);
      } catch (fallbackError: any) {
        console.error(`[Gemini Frontend] Fallback model (${FALLBACK_MODEL}) also failed:`, fallbackError);
        throw new Error(BUSY_SERVERS_MESSAGE);
      }
    } else {
      // Retry fallback on other transient failures after 2s
      console.log(`[Gemini Frontend] Retrying with fallback model ${FALLBACK_MODEL} after 2s...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      try {
        rawHtml = await callGeminiModel(FALLBACK_MODEL, contents);
      } catch (fallbackError: any) {
        console.error(`[Gemini Frontend] Fallback failed:`, fallbackError);
        if (isOverloadOr503(fallbackError) || isOverloadOr503(primaryError)) {
          throw new Error(BUSY_SERVERS_MESSAGE);
        }
        throw fallbackError;
      }
    }
  }

  const cleaned = cleanHtmlOutput(rawHtml);
  if (!cleaned) {
    throw new Error('Nessun codice HTML restituito da Gemini.');
  }

  return cleaned;
}
