import { randomUUID } from 'node:crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { fromInstanceMetadata } from '@smithy/credential-provider-imds';

const RESUME_MAX_BYTES = 10 * 1024 * 1024;
const RESUME_MAX_BASE64_LENGTH = Math.ceil(RESUME_MAX_BYTES / 3) * 4;
export const RESUME_MAX_BODY_BYTES = RESUME_MAX_BASE64_LENGTH + 4096;

const MIME_TYPES = new Map([
  ['pdf', 'application/pdf'],
  ['doc', 'application/msword'],
  ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
]);

export async function handleResumeUpload(body = {}) {
  const { fileName, fileData } = body ?? {};
  const extension = typeof fileName === 'string' ? /\.(pdf|docx?)$/i.exec(fileName)?.[1].toLowerCase() : '';
  if (!MIME_TYPES.has(extension) || typeof fileData !== 'string') {
    return { status: 400, json: { ok: false, error: 'A PDF, DOC, or DOCX resume is required' } };
  }

  const base64 = fileData.replace(/^data:[^,]{0,256};base64,/, '');
  if (base64.length > RESUME_MAX_BASE64_LENGTH) {
    return { status: 413, json: { ok: false, error: 'Resume must be 10 MB or smaller' } };
  }

  if (!base64 || base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
    return { status: 400, json: { ok: false, error: 'Invalid or empty file data' } };
  }
  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length > RESUME_MAX_BYTES) {
    return { status: 413, json: { ok: false, error: 'Resume must be 10 MB or smaller' } };
  }

  const bucket = process.env.AWS_S3_RESUME_BUCKET;
  if (!bucket) {
    console.error('[resume-upload] AWS_S3_RESUME_BUCKET is missing');
    return { status: 503, json: { ok: false, error: 'Resume storage is unavailable' } };
  }

  const region = process.env.AWS_REGION || 'us-east-2';
  const prefix = (process.env.AWS_S3_RESUME_FOLDER || 'resumes').replace(/\/+$/, '');
  const key = `${prefix}/${randomUUID()}.${extension}`;

  const s3Client = new S3Client({
    region,
    credentials: fromInstanceMetadata({ ec2MetadataV1Disabled: true }),
  });

  try {
    await s3Client.send(new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: MIME_TYPES.get(extension),
      ContentDisposition: `attachment; filename="resume.${extension}"`,
    }));

    // This is an object page. AWS authenticates the reviewer and enforces IAM on download.
    const consoleUrl = new URL(`https://s3.console.aws.amazon.com/s3/object/${encodeURIComponent(bucket)}`);
    consoleUrl.searchParams.set('region', region);
    consoleUrl.searchParams.set('prefix', key);
    return { status: 200, json: { ok: true, url: consoleUrl.href } };
  } catch (err) {
    console.error('[resume-upload] S3 upload failed:', err?.name);
    return { status: 502, json: { ok: false, error: 'Failed to upload resume' } };
  } finally {
    s3Client.destroy();
  }
}
