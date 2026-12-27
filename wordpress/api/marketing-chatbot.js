/**
 * Vercel serverless function — Groq key stays server-side (GROQ_API_KEY).
 */
import { handleMarketingChatbot, CHATBOT_MAX_BODY_BYTES } from '../src/server/marketingChatbotHandler.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  const rawSize = Buffer.byteLength(typeof body === 'string' ? body : JSON.stringify(body ?? {}));
  if (rawSize > CHATBOT_MAX_BODY_BYTES || Number(req.headers?.['content-length']) > CHATBOT_MAX_BODY_BYTES) {
    return res.status(413).json({ error: 'Request body is too large' });
  }

  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const result = await handleMarketingChatbot(body, req);
  if (result.retryAfter) res.setHeader('Retry-After', result.retryAfter);
  return res.status(result.status).json(result.json);
}
