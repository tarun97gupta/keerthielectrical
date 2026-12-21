import { useEffect, useState } from 'react';
import { ArrowUp, FileText, Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icon.jsx';
import { useQuote } from './QuoteModal.jsx';
import { company, whatsappLink } from '../data/site.js';

export default function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { openQuote } = useQuote();
  const whatsapp = whatsappLink();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 700);
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className={`fab-stack${pastHero ? ' is-active' : ''}`}>
        <button
          type="button"
          className={`fab fab--top ${scrolled ? 'is-visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          tabIndex={scrolled ? 0 : -1}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
        <a className="fab fab--link fab--email" href={`mailto:${company.email}`} aria-label={`Email ${company.email}`}>
          <Mail size={22} aria-hidden="true" />
          <span className="fab__label">Email us</span>
        </a>
        <a className="fab fab--link fab--call" href={company.phoneHref} aria-label={`Call ${company.phone}`}>
          <Phone size={22} aria-hidden="true" />
          <span className="fab__label">Call us</span>
        </a>
        {whatsapp && (
          <a className="fab fab--link fab--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
            <WhatsAppIcon size={26} />
            <span className="fab__label">Chat with us</span>
          </a>
        )}
      </div>

      <nav className="action-bar" aria-label="Quick actions">
        <a href={company.phoneHref}>
          <Phone size={19} aria-hidden="true" />
          Call
        </a>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={19} />
            WhatsApp
          </a>
        )}
        <button type="button" className="action-bar__primary" onClick={() => openQuote()}>
          <FileText size={19} aria-hidden="true" />
          Get a quote
        </button>
      </nav>
    </>
  );
}
