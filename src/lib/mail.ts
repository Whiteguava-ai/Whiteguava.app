import nodemailer from 'nodemailer';
import { CONTACT_EMAILS, SITE_NAME } from './site';

/** Server only. Everything the website sends goes out through this one mailbox. */
const USER = process.env.SMTP_USER || CONTACT_EMAILS[0];
const PORT = Number(process.env.SMTP_PORT || 465);
export const MAIL_FROM = process.env.SMTP_FROM || `"${SITE_NAME}" <${USER}>`;
export const MAIL_TO = process.env.CONTACT_TO_EMAIL || CONTACT_EMAILS[0];

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function mailer() {
  const pass = process.env.SMTP_PASS;
  if (!pass) throw new Error('SMTP_PASS is not set');
  return nodemailer.createTransport({ host: process.env.SMTP_HOST || 'smtp.zoho.com', port: PORT, secure: PORT === 465, auth: { user: USER, pass } });
}
