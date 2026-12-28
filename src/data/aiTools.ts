export interface AITool {
  id: string;
  name: string;
  category: 'Video' | 'Voce & Audio' | 'Siti Web & Codice' | 'Immagini' | 'Avatar' | 'Editing & Social' | 'Produttività';
  badge: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  affiliateUrl: string;
  samplePrompt: string;
  keywords: string[];
  rating: number;
  pricing: 'Gratuito / Freemium' | 'Freemium' | 'A pagamento';
}

export const AI_TOOLS: AITool[] = [
  {
    id: 'kling-ai',
    name: 'Kling AI',
    category: 'Video',
    badge: 'Top Video 4K',
    shortDescription: 'Generatore video cinematico all\'avanguardia con fisica realistica.',
    fullDescription: 'Kling AI permette di creare video cinematografici sbalorditivi a partire da un prompt testuale o da un\'immagine di riferimento. Gestisce dinamicamente la fisica dei movimenti, i riflessi e le espressioni dei personaggi con una qualità 4K eccezionale.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://klingai.org',
    samplePrompt: 'Un astronauta che cammina con passo fiero su Marte al tramonto, luce cinematografica, 4K, fotorealistico',
    keywords: ['video', 'cinema', 'movimento', 'animazione', 'fisica', '4k', 'cinematico', 'marte', 'astronauta'],
    rating: 4.9,
    pricing: 'Freemium',
  },
  {
    id: 'google-veo',
    name: 'Google Veo',
    category: 'Video',
    badge: 'Video HD Ultra',
    shortDescription: 'Il modello video avanzato di Google per clip ad altissima definizione.',
    fullDescription: 'Google Veo è in grado di comprendere sfumature cinematografiche complesse come timelapse, riprese aeree e panorami mozzafiato con una coerenza visiva sorprendente.',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://deepmind.google/technologies/veo/',
    samplePrompt: 'Ripresa aerea con drone di una foresta incantata all\'alba con nebbia dorata, 60fps',
    keywords: ['video', 'google', 'drone', 'natura', 'paesaggio', 'hd', 'cinematografico'],
    rating: 4.8,
    pricing: 'Freemium',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'Voce & Audio',
    badge: 'Voce Umana 99%',
    shortDescription: 'La migliore sintesi vocale e clonazione vocale al mondo.',
    fullDescription: 'ElevenLabs genera voci sintetiche indistinguibili da quelle umane, con intonazione emotiva, respiri e doppiaggio in oltre 30 lingue. Perfetto per audiolibri, TikTok, podcast e video YouTube.',
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://elevenlabs.io',
    samplePrompt: 'Narrazione epica e profonda con voce calda e coinvolgente per un documentario storico',
    keywords: ['voce', 'audio', 'tts', 'clonazione', 'podcast', 'parlato', 'doppiaggio', 'narratore'],
    rating: 5.0,
    pricing: 'Freemium',
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    category: 'Avatar',
    badge: 'Avatar AI & LipSync',
    shortDescription: 'Crea presentatori realistici e traduci video in qualsiasi lingua con sync labiale perfetto.',
    fullDescription: 'HeyGen permette di generare avatar parlanti ultra-realistici o di clonare la tua faccia e voce per tradurre automaticamente video in 40+ lingue mantenendo il movimento esatto delle labbra.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.heygen.com',
    samplePrompt: 'Presentatore professionale in abito scuro che spiega un prodotto tecnologico con gestualità naturale',
    keywords: ['avatar', 'video', 'presentatore', 'lipsync', 'traduzione', 'lingue', 'marketing'],
    rating: 4.9,
    pricing: 'Freemium',
  },
  {
    id: 'lovable',
    name: 'Lovable.dev',
    category: 'Siti Web & Codice',
    badge: 'Siti & App Full-Stack',
    shortDescription: 'Crea applicazioni web complete e interattive solo descrivendole a parole.',
    fullDescription: 'Lovable trasforma prompt testuali in codice React, Tailwind CSS e TypeScript perfettamente funzionante e pronto per la produzione in pochi secondi.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://lovable.dev',
    samplePrompt: 'Crea una dashboard finanziaria con grafici interattivi, dark mode e tabella delle transazioni recenti',
    keywords: ['siti', 'web', 'app', 'codice', 'react', 'frontend', 'programmazione', 'landing page'],
    rating: 4.9,
    pricing: 'Freemium',
  },
  {
    id: 'ideogram',
    name: 'Ideogram & Flux',
    category: 'Immagini',
    badge: 'Scritte & Grafica',
    shortDescription: 'Generazione di immagini strabilianti con rendering perfetto del testo.',
    fullDescription: 'Ideogram e Flux eccellono nella generazione di grafiche, poster e loghi in cui la scrittura all\'interno dell\'immagine risulta nitida, senza errori di ortografia.',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://ideogram.ai',
    samplePrompt: 'Un manifesto vintage con la scritta "KLYBOT AI" in grande stile neon azzurro e viola, cyberpunk',
    keywords: ['immagini', 'grafica', 'testo', 'logo', 'poster', 'flux', 'ideogram', 'arte'],
    rating: 4.9,
    pricing: 'Freemium',
  },
  {
    id: 'suno-ai',
    name: 'Suno AI',
    category: 'Voce & Audio',
    badge: 'Canzoni Complete',
    shortDescription: 'Crea brani musicali completi con testi, voce e strumenti di qualsiasi genere.',
    fullDescription: 'Suno AI compone tracce musicali professionali in pochi secondi a partire da un semplice genere e testo. Ottimo per jingle, sigle TikTok e produzioni musicali.',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://suno.com',
    samplePrompt: 'Un brano synthwave energico anni 80 con ritornello orecchiabile e voce maschile melodica',
    keywords: ['musica', 'canzoni', 'audio', 'brano', 'synthwave', 'jingle', 'melodia', 'cantare'],
    rating: 4.8,
    pricing: 'Freemium',
  },
  {
    id: 'capcut-ai',
    name: 'CapCut AI',
    category: 'Editing & Social',
    badge: 'Viral TikTok & Reels',
    shortDescription: 'Editing video automatico, sottotitoli dinamici e rimozione sfondo per creator.',
    fullDescription: 'Gli strumenti AI di CapCut generano automaticamente sottotitoli colorati in stile Alex Hormozi, tagliano i silenzi e migliorano la qualità video per esplodere su TikTok e Instagram.',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.capcut.com',
    samplePrompt: 'Genera sottotitoli dinamici con animazione pop-up e parole chiave evidenziate in giallo',
    keywords: ['editing', 'video', 'tiktok', 'reels', 'sottotitoli', 'social', 'taglio', 'creator'],
    rating: 4.9,
    pricing: 'Gratuito / Freemium',
  },
  {
    id: 'runway',
    name: 'Runway Gen-3',
    category: 'Video',
    badge: 'VFX & Effetti Speciali',
    shortDescription: 'Suite di produzione video e intelligenza artificiale generativa cinematografica.',
    fullDescription: 'Runway Gen-3 Alpha offre controllo avanzato sui movimenti di camera, motion brush per animare parti specifiche dell\'immagine e rimozione oggetti in tempo reale.',
    imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://runwayml.com',
    samplePrompt: 'Effetto camera carrellata in avanti attraverso un portale dimensionale luminescente, cyberpunk',
    keywords: ['video', 'vfx', 'effetti', 'runway', 'motion brush', 'animazione', 'cinema'],
    rating: 4.9,
    pricing: 'Freemium',
  }
];

export function findMatchingTools(query: string): AITool[] {
  const q = query.toLowerCase().trim();
  if (!q) return AI_TOOLS.slice(0, 4);

  const tokens = q.split(/\s+/);
  
  const scored = AI_TOOLS.map((tool) => {
    let score = 0;
    const text = `${tool.name} ${tool.category} ${tool.shortDescription} ${tool.fullDescription} ${tool.keywords.join(' ')}`.toLowerCase();

    tokens.forEach((token) => {
      if (text.includes(token)) {
        score += 2;
      }
      tool.keywords.forEach((kw) => {
        if (kw.includes(token)) score += 3;
      });
      if (tool.category.toLowerCase().includes(token)) score += 4;
      if (tool.name.toLowerCase().includes(token)) score += 5;
    });

    return { tool, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // If score > 0 return matched, otherwise return top category matches or default
  const filtered = scored.filter((s) => s.score > 0).map((s) => s.tool);
  if (filtered.length > 0) {
    return filtered;
  }

  // Fallback: return tools containing partial match or first 3
  return AI_TOOLS.slice(0, 3);
}
