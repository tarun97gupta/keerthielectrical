import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { useApi } from '../hooks/useApi.js';
import { company, navLinks } from '../data/site.js';
import { useQuote } from './QuoteModal.jsx';

function MegaMenu({ categories, products }) {
  return (
    <div className="mega" role="region" aria-label="Products">
      <div className="mega__inner">
        <div className="mega__catalog">
          {categories.map((category) => {
            const items = products.filter((product) => product.category === category.id);
            return (
              <div key={category.id} className="mega__col">
                <Link className="mega__col-title" to={`/products?category=${category.id}`} viewTransition>
                  {category.label}
                  <small>View all</small>
                </Link>
                <ul>
                  {items.map((product) => (
                    <li key={product.id}>
                      <Link to={`/products/${product.slug}`} viewTransition>
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <Link className="mega__bar" to="/contact" viewTransition>
          <span>
            <b>Not on the list?</b>
            <small>We fabricate to your drawings.</small>
          </span>
          <span className="mega__bar-link">
            Talk to an engineer <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}

function releasePointerFocus(container) {
  const active = document.activeElement;
  if (active instanceof HTMLElement && container.contains(active)) active.blur();
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaDismissed, setMegaDismissed] = useState(false);
  const location = useLocation();
  const { data } = useApi('/products');
  const { openQuote } = useQuote();

  const requestQuote = () => {
    setOpen(false);
    openQuote();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) return;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__note">
            <BadgeCheck size={14} aria-hidden="true" /> ISO 9001:2015 certified manufacturer · Pan-India delivery
          </span>
          <div className="topbar__links">
            <a href={`mailto:${company.email}`}>
              <Mail size={14} aria-hidden="true" /> {company.email}
            </a>
            <a href={company.phoneHref}>
              <Phone size={14} aria-hidden="true" /> {company.phone}
            </a>
          </div>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container nav-wrap">
          <Link className="brand" to="/" aria-label={`${company.name} home`} viewTransition>
            <img src="/assets/kef-logo.png" alt="" width="44" height="48" />
            <span>
              <b>{company.name}</b>
              <small>Panels · Poles · Structures</small>
            </span>
          </Link>

          <nav id="primary-nav" className="nav-links" aria-label="Primary navigation">
            {navLinks.map((link) =>
              link.mega && data?.categories?.length ? (
                <div
                  key={link.to}
                  className={`nav-item nav-item--mega ${megaDismissed ? 'is-dismissed' : ''}`}
                  onClick={(event) => {
                    setMegaDismissed(true);
                    releasePointerFocus(event.currentTarget);
                  }}
                  onMouseLeave={(event) => {
                    setMegaDismissed(false);
                    releasePointerFocus(event.currentTarget);
                  }}
                >
                  <NavLink to={link.to} viewTransition>
                    {link.label}
                    <ChevronDown size={15} aria-hidden="true" className="nav-item__chevron" />
                  </NavLink>
                  <MegaMenu categories={data.categories} products={data.products} />
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={link.to === '/' ? 'nav-links__home' : undefined}
                  viewTransition
                >
                  {link.label}
                </NavLink>
              ),
            )}
            <div className="nav-links__contact">
              <button type="button" className="button button--block" onClick={requestQuote}>
                Request a quote <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a href={company.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`}>
                <Mail size={16} aria-hidden="true" /> {company.email}
              </a>
            </div>
          </nav>

          <div className="nav-actions">
            <button type="button" className="button button--small" onClick={requestQuote}>
              Request a quote <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div className={`nav-backdrop ${open ? 'is-visible' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </>
  );
}
