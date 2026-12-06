import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, FileText, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icon.jsx';
import { company, whatsappLink } from '../data/site.js';

export default function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);
  const whatsapp = whatsappLink();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fab-stack">
        <button
          type="button"
          className={`fab fab--top ${scrolled ? 'is-visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          tabIndex={scrolled ? 0 : -1}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
        {whatsapp && (
          <a className="fab fab--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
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
        <Link className="action-bar__primary" to="/contact" viewTransition>
          <FileText size={19} aria-hidden="true" />
          Get a quote
        </Link>
      </nav>
    </>
  );
}
