import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
const allowed = new Map([['application/pdf','pdf'],['application/msword','doc'],['application/vnd.openxmlformats-officedocument.wordprocessingml.document','docx']]);
export async function saveCv(file: File) {
  const max = Number(process.env.MAX_UPLOAD_MB || 5) * 1024 * 1024;
  if (!file || file.size === 0) throw new Error('CV upload is required.');
  if (file.size > max) throw new Error(`CV must be ${process.env.MAX_UPLOAD_MB || 5}MB or smaller.`);
  const ext = allowed.get(file.type);
  if (!ext) throw new Error('Only PDF, DOC, or DOCX files are accepted.');
  const dir = path.resolve(process.env.UPLOAD_DIR || './uploads');
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const storedName = `${crypto.randomUUID()}.${ext}`;
  const target = path.join(dir, storedName);
  await writeFile(target, Buffer.from(await file.arrayBuffer()), { mode: 0o600 });
  return { originalName: file.name, storedName, path: target, mimeType: file.type, size: file.size };
}
