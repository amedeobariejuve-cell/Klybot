export async function generateWebsiteClient(
  prompt: string,
  conversationHistory: any[] = [],
  image?: { data: string; mime_type: string }
): Promise<string> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      conversationHistory,
      image,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.error || 'Errore durante la generazione del sito web.');
  }

  if (!data?.html) {
    throw new Error('Nessun codice HTML restituito dal server.');
  }

  return data.html;
}
