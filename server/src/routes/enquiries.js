import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { saveEnquiry } from '../lib/enquiryStore.js';
import { sendEnquiryEmail } from '../lib/mailer.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many enquiries from this address. Please try again in a few minutes.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

function validate(body = {}) {
  const data = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 20),
    location: clean(body.location, 120),
    requirement: clean(body.requirement, 120) || 'General enquiry',
    details: clean(body.details, 4000),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (data.details.length > 0 && data.details.length < 10) errors.details = 'Please add a little more detail.';

  return { data, errors };
}

router.post('/', limiter, async (req, res, next) => {
  // Hidden "website" field: real visitors never fill it in, bots usually do.
  if (req.body?.website) return res.status(201).json({ ok: true });

  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) {
    return res.status(422).json({ error: 'Please check the highlighted fields.', fields: errors });
  }

  try {
    const enquiry = await saveEnquiry({ ...data, ip: req.ip, userAgent: req.get('user-agent') || '' });
    sendEnquiryEmail(enquiry).catch((error) => console.error('[mail] Failed to send enquiry email:', error.message));
    res.status(201).json({ ok: true, id: enquiry.id });
  } catch (error) {
    next(error);
  }
});

export default router;
