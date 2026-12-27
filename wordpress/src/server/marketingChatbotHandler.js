import { isIP } from 'node:net';
import {
  ASSESSMENT_SYSTEM_PROMPT,
  HACKATHON_SYSTEM_PROMPT,
  LMS_SYSTEM_PROMPT,
} from './marketingChatbotPrompts.js';

const TOPIC_PROMPTS = new Map([
  ['lms', LMS_SYSTEM_PROMPT],
  ['assessment', ASSESSMENT_SYSTEM_PROMPT],
  ['hackathon', HACKATHON_SYSTEM_PROMPT],
]);

const DEFAULT_GROQ_MODEL = 'qwen/qwen3.8-27b';
const MAX_QUESTION_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 10;
const MAX_HISTORY_MESSAGE_LENGTH = 2000;
export const CHATBOT_MAX_BODY_BYTES = 128 * 1024;

const RATE_WINDOW_MS = 60_000;
let windowEnd = 0;
let totalRequests = 0;
const requestsByIp = new Map();

function clientIp(req) {
  const peer = req?.socket?.remoteAddress;
  const forwarded = req?.headers?.['x-real-ip'];
  if (
    process.env.MARKETING_TRUST_LOCAL_PROXY === 'true' &&
    ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(peer) &&
    typeof forwarded === 'string' && isIP(forwarded)
  ) {
    return forwarded;
  }
  return peer || 'unknown';
}

function rateLimit(req) {
  const now = Date.now();
  if (now >= windowEnd) {
    windowEnd = now + RATE_WINDOW_MS;
    totalRequests = 0;
    requestsByIp.clear();
  }

  const ip = clientIp(req);
  const count = requestsByIp.get(ip) || 0;
  if (count >= 10 || totalRequests >= 120) {
    return {
      status: 429,
      retryAfter: Math.ceil((windowEnd - now) / 1000),
      json: { error: 'Too many chat requests. Please try again shortly.' },
    };
  }

  requestsByIp.set(ip, count + 1);
  totalRequests += 1;
}

export async function handleMarketingChatbot(body = {}, req) {
  const limited = rateLimit(req);
  if (limited) return limited;

  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  const prompt = TOPIC_PROMPTS.get(body?.topicId ?? 'lms');
  if (!prompt || !question || question.length > MAX_QUESTION_LENGTH) {
    return {
      status: 400,
      json: { error: 'Provide a supported chat topic and a question of 1–2000 characters.' },
    };
  }

  const history = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY_MESSAGES) : [];
  const messages = [{ role: 'system', content: prompt }];
  for (const message of history) {
    if (
      (message?.role === 'assistant' || message?.role === 'user') &&
      typeof message.content === 'string'
    ) {
      messages.push({ role: message.role, content: message.content.slice(0, MAX_HISTORY_MESSAGE_LENGTH) });
    }
  }
  messages.push({ role: 'user', content: question });

  const apiKey = process.env.GROQ_API_KEY || process.env.GROQ_API_KEY_SECRET;
  if (!apiKey) {
    console.error('[marketing-chatbot] Groq credentials are missing');
    return { status: 503, json: { error: 'Chat is temporarily unavailable.' } };
  }

  const signal = AbortSignal.timeout(10_000);
  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL,
        messages,
        temperature: 0.4,
        max_tokens: 2048,
      }),
      signal,
    });

    if (!groqRes.ok) {
      await groqRes.body?.cancel();
      console.error('[marketing-chatbot] Groq returned HTTP', groqRes.status);
      return { status: 502, json: { error: 'Chat is temporarily unavailable.' } };
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || '';
    if (!reply) return { status: 502, json: { error: 'Empty reply from assistant.' } };

    return { status: 200, json: { reply } };
  } catch {
    if (signal.aborted) {
      return { status: 504, json: { error: 'Chat request timed out. Please try again.' } };
    }
    console.error('[marketing-chatbot] Groq request failed');
    return { status: 502, json: { error: 'Chat is temporarily unavailable.' } };
  }
}

export async function readJsonBody(req, maxBytes = Infinity) {
  const tooLarge = () => Object.assign(new Error('Request body is too large'), { status: 413 });
  if (Number(req.headers?.['content-length']) > maxBytes) throw tooLarge();

  const chunks = [];
  let bytes = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > maxBytes) throw tooLarge();
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8') || '{}';
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error('Invalid JSON body'), { status: 400 });
  }
}
