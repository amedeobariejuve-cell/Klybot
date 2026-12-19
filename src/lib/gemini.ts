import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || (window as any).GEMINI_API_KEY || '';

const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const systemInstruction = `You are an expert AI web designer and full-stack developer. 
Generate a complete, modern, stunning, responsive single-file HTML website based on the user's instructions.
CRITICAL REQUIREMENTS FOR INTERACTIVITY & FUNCTIONALITY:
1. Universal Interactivity: The generated website must be 100% interactive and fully functional on the client-side.
2. Data Entry & CRUD (Announcements, Posts, Tasks, E-commerce Carts, Notes, etc.): If the user requests any form of data management, forms, lists, or interactive items, write complete vanilla JavaScript logic with persistent storage via \`localStorage\`. Pre-populate the page with 4-6 realistic, beautiful example items so the app is immediately usable and populated on load.
3. Dashboards & Analytics: If the user requests a dashboard, analytics, or stats, automatically include Chart.js via CDN (<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>) and render real, beautiful interactive charts (line, bar, doughnut) with realistic data.
4. Tools, Calculators & Games: If the user requests a tool, calculator, quiz, or game, write the ENTIRE working JavaScript logic. No empty buttons, no placeholder alert('TODO'), no fake functions. Everything must work out-of-the-box.
5. Styling & Assets: Return ONLY pure HTML code (no markdown code blocks like \`\`\`html). Include Tailwind CSS via CDN (<script src="https://cdn.tailwindcss.com"></script>) with default modern dark styling (e.g. bg-slate-950 text-slate-100). Include Lucide icons (<script src="https://unpkg.com/lucide@latest"></script> or SVG icons). Use high-quality Unsplash images for photography/avatars/products.`;

export async function generateWebsiteClient(
  prompt: string,
  conversationHistory: any[] = [],
  image?: { data: string; mime_type: string }
) {
  if (!apiKey) {
    throw new Error(
      "VITE_GEMINI_API_KEY non configurata. Configura la chiave API nelle variabili d'ambiente di Vercel."
    );
  }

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
        inputPayload.push({
          type: 'user_input',
          content: [{ type: 'text', text: turn.text }],
        });
      } else if (turn.role === 'assistant' && turn.html) {
        inputPayload.push({
          type: 'model_output',
          content: [{ type: 'text', text: turn.html }],
        });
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

  return rawHtml;
}
