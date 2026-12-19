export async function generateWebsiteClient(
  prompt: string,
  conversationHistory: any[] = [],
  image?: { data: string; mime_type: string }
) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      conversationHistory,
      image,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Errore durante la generazione del sito');
  }

  return data.html;
}
