import nodemailer from 'nodemailer';
export async function sendEmail(to: string, subject: string, text: string) {
  const required = ['SMTP_HOST','SMTP_PORT','SMTP_USER','SMTP_PASS','EMAIL_FROM'];
  const missing = required.filter((k)=>!process.env[k]);
  if (missing.length) throw new Error(`Email not configured. Missing: ${missing.join(', ')}`);
  const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, text });
}
