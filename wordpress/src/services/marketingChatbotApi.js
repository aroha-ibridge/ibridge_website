/**
 * Calls local Vite/dev proxy (or same-origin handler) so the Groq key
 * never needs a browser→api.groq.com request (avoids CORS failures).
 */
export async function askMarketingChatbot(question, history = [], topicId = 'lms') {
  const trimmed = question.trim();
  if (!trimmed) return '';

  const response = await fetch('/api/marketing-chatbot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topicId,
      question: trimmed,
      history: history.slice(-10).map((m) => ({
        role: m.role === 'bot' ? 'assistant' : 'user',
        content: m.text.slice(0, 2000),
      })),
    }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    /* ignore */
  }

  if (!response.ok) {
    const detail = data?.error || data?.message || `HTTP ${response.status}`;
    throw new Error(detail);
  }

  const content = typeof data?.reply === 'string' ? data.reply.trim() : '';
  if (!content) throw new Error('Empty reply from assistant');
  return content;
}
