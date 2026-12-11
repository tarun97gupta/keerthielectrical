import { Link } from 'react-router-dom';
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { WhatsAppIcon } from './Icon.jsx';
import { company, navLinks, standards, whatsappLink } from '../data/site.js';

const productLinks = [
  { label: 'Electrical panels', category: 'panels' },
  { label: 'Lighting & MS poles', category: 'poles' },
  { label: 'Solar structures & pole boxes', category: 'structures' },
  { label: 'Custom fabrication', category: 'custom' },
];

const socialIcons = { linkedin: Linkedin, facebook: Facebook, instagram: Instagram, youtube: Youtube };

export default function Footer() {
  const socials = Object.entries(company.social).filter(([, url]) => url);
  const whatsapp = whatsappLink();

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link className="brand brand--footer" to="/" viewTransition>
            <img src="/assets/kef-logo.png" alt="" width="44" height="48" />
            <span>
              <b>{company.name}</b>
              <small>{company.tagline}</small>
            </span>
          </Link>
          <p>{company.description}</p>
          <ul className="footer__badges" aria-label="Standards">
            {standards.slice(0, 4).map((item) => (
              <li key={item.title}>{item.title}</li>
            ))}
          </ul>
          {socials.length > 0 && (
            <ul className="footer__social">
              {socials.map(([network, url]) => {
                const SocialIcon = socialIcons[network];
                return (
                  <li key={network}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={network}>
                      <SocialIcon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            {navLinks.slice(1).map((link) => (
              <li key={link.to}>
                <Link to={link.to} viewTransition>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Products</h3>
          <ul>
            {productLinks.map((link) => (
              <li key={link.category}>
                <Link to={`/products?category=${link.category}`} viewTransition>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" viewTransition>
                View all products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Get in touch</h3>
          <ul className="footer__contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={company.phoneHref}>{company.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            {whatsapp && (
              <li>
                <WhatsAppIcon size={16} />
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </li>
            )}
            <li>
              <MapPin size={16} aria-hidden="true" />
              {company.mapLink ? (
                <a className="footer__address" href={company.mapLink} target="_blank" rel="noopener noreferrer">
                  {company.address || company.location}
                  {company.plusCode && <span>Plus code {company.plusCode}</span>}
                </a>
              ) : (
                <span>{company.address || company.location}</span>
              )}
            </li>
            <li>
              <Clock size={16} aria-hidden="true" />
              <span>{company.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <small>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </small>
          <a
            className="footer__credit"
            href="https://www.xenexo.in"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/assets/xenexo-logo.png" alt="" width="28" height="28" />
            <span>Designed and Developed by Xenexo Technologies, Hyderabad</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
