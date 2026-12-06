import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { WhatsAppIcon } from './Icon.jsx';
import { company, whatsappLink } from '../data/site.js';

export default function CtaBand({
  eyebrow = 'Start your project',
  title = 'Have a requirement in mind?',
  text = `Share your specifications and our estimation desk will respond ${company.responseTime}.`,
}) {
  const whatsapp = whatsappLink();

  return (
    <section className="cta">
      <Reveal className="container">
        <div className="cta__card">
          <div className="cta__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta__actions">
            <Link className="button button--accent" to="/contact" viewTransition>
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className="button button--ghost" href={company.phoneHref}>
              <Phone size={16} aria-hidden="true" /> {company.phone}
            </a>
            {whatsapp && (
              <a className="cta__whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Prefer WhatsApp? Message us
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
