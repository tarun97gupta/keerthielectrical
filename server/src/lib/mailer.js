import nodemailer from 'nodemailer';
import { config } from '../config.js';

const { mail } = config;

const transporter = mail.host
  ? nodemailer.createTransport({
      host: mail.host,
      port: mail.port,
      secure: mail.secure,
      auth: mail.user ? { user: mail.user, pass: mail.pass } : undefined,
    })
  : null;

export const mailEnabled = Boolean(transporter);

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export async function sendEnquiryEmail(enquiry) {
  if (!transporter) return false;

  const rows = [
    ['Name', enquiry.name],
    ['Company', enquiry.company],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Site location', enquiry.location],
    ['Requirement', enquiry.requirement],
    ['Details', enquiry.details],
  ].filter(([, value]) => value);

  await transporter.sendMail({
    from: mail.from,
    to: mail.to,
    replyTo: enquiry.email,
    subject: `New website enquiry: ${enquiry.requirement} - ${enquiry.name}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<table cellpadding="6">${rows
      .map(([label, value]) => `<tr><th align="left">${label}</th><td>${escapeHtml(value).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`,
  });
  return true;
}
