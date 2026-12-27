/**
 * Vercel serverless function for resume uploads to AWS S3.
 * AWS credentials stay server-side.
 */
import { handleResumeUpload, RESUME_MAX_BODY_BYTES } from '../src/server/resumeUploadHandler.js';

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
  if (rawSize > RESUME_MAX_BODY_BYTES || Number(req.headers?.['content-length']) > RESUME_MAX_BODY_BYTES) {
    return res.status(413).json({ error: 'Request body is too large' });
  }

  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const result = await handleResumeUpload(body || {});
  return res.status(result.status).json(result.json);
}
