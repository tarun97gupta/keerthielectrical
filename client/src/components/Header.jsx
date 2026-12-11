import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Building2,
  ChevronDown,
  Factory,
  FolderKanban,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useApi } from '../hooks/useApi.js';
import { company, navLinks, whatsappLink } from '../data/site.js';
import { WhatsAppIcon } from './Icon.jsx';
import { useQuote } from './QuoteModal.jsx';

const linkIcons = {
  '/': Home,
  '/about': Building2,
  '/products': LayoutGrid,
  '/manufacturing': Factory,
  '/projects': FolderKanban,
  '/resources': BookOpen,
  '/contact': Mail,
};

function LinkIcon({ to }) {
  const Icon = linkIcons[to] || LayoutGrid;
  return (
    <span className="nav-link__icon">
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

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
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();
  const { data } = useApi('/products');
  const { openQuote } = useQuote();
  const closeRef = useRef(null);
  const toggleRef = useRef(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(false);
  const whatsapp = whatsappLink();

  const closeMenu = () => {
    restoreFocus.current = true;
    setOpen(false);
  };

  const requestQuote = () => {
    setOpen(false);
    openQuote();
  };

  const toggleMenu = () => {
    setProductsOpen((current) => (open ? current : location.pathname.startsWith('/products')));
    setOpen((value) => !value);
  };

  const detailSlug = location.pathname.startsWith('/products/') ? location.pathname.split('/')[2] : '';
  const detailCategory = data?.products?.find((product) => product.slug === detailSlug)?.category || '';
  const pathCategory = new URLSearchParams(location.search).get('category') || '';
  const currentCategory = pathCategory || detailCategory;

  const subActive = (id) => {
    if (!location.pathname.startsWith('/products')) return false;
    if (id === 'all') return location.pathname === '/products' && !pathCategory;
    return currentCategory === id;
  };

  const countIn = (id) =>
    data?.products ? data.products.filter((product) => id === 'all' || product.category === id).length : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeRef.current?.focus({ preventScroll: true });
      return;
    }
    if (wasOpen.current && restoreFocus.current) {
      restoreFocus.current = false;
      toggleRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) {
      if (window.scrollX) window.scrollTo(0, window.scrollY);
      return undefined;
    }

    const desktop = window.matchMedia('(min-width: 1241px)');
    const closeIfDesktop = () => {
      if (!desktop.matches) return;
      restoreFocus.current = true;
      setOpen(false);
    };
    closeIfDesktop();
    desktop.addEventListener('change', closeIfDesktop);

    const onKey = (event) => {
      if (event.key === 'Escape') {
        restoreFocus.current = true;
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const drawer = document.getElementById('primary-nav');
      if (!drawer) return;
      const items = [...drawer.querySelectorAll('a[href], button:not([disabled])')].filter(
        (el) => !el.closest('[inert]') && el.getClientRects().length > 0,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      desktop.removeEventListener('change', closeIfDesktop);
      window.removeEventListener('keydown', onKey);
    };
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

          <div className="nav-shell">
          <nav
            id="primary-nav"
            className="nav-links"
            aria-label={open ? 'Menu' : 'Primary navigation'}
            aria-modal={open ? true : undefined}
            role={open ? 'dialog' : undefined}
          >
            <div className="drawer-head">
              <Link className="brand" to="/" aria-label={`${company.name} home`} viewTransition>
                <img src="/assets/kef-logo.png" alt="" width="44" height="48" />
                <span>
                  <b>{company.name}</b>
                  <small>{company.tagline}</small>
                </span>
              </Link>
              <button
                ref={closeRef}
                type="button"
                className="drawer-close"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <p className="drawer-meta">
              <BadgeCheck size={14} aria-hidden="true" /> ISO 9001:2015 · Hyderabad
            </p>

            <div className="drawer-list">
              {navLinks.map((link) =>
                link.mega && data?.categories?.length ? (
                  <div
                    key={link.to}
                    className={`nav-item nav-item--mega ${megaDismissed ? 'is-dismissed' : ''}`}
                    onClick={(event) => {
                      if (event.target.closest('.nav-expand, .nav-sub')) return;
                      setMegaDismissed(true);
                      releasePointerFocus(event.currentTarget);
                    }}
                    onMouseLeave={(event) => {
                      setMegaDismissed(false);
                      releasePointerFocus(event.currentTarget);
                    }}
                  >
                    <div className="nav-row">
                      <NavLink to={link.to} viewTransition>
                        <LinkIcon to={link.to} />
                        <span className="nav-link__label">{link.label}</span>
                        <ChevronDown size={15} aria-hidden="true" className="nav-item__chevron" />
                      </NavLink>
                      <button
                        type="button"
                        className="nav-expand"
                        aria-expanded={productsOpen}
                        aria-controls="mobile-product-cats"
                        onClick={() => setProductsOpen((value) => !value)}
                      >
                        <ChevronDown size={18} aria-hidden="true" />
                        <span className="sr-only">{productsOpen ? 'Hide product categories' : 'Show product categories'}</span>
                      </button>
                    </div>
                    <MegaMenu categories={data.categories} products={data.products} />
                    <div id="mobile-product-cats" className={`nav-sub ${productsOpen ? 'is-open' : ''}`}>
                      <div className="nav-sub__clip" inert={!productsOpen}>
                        <div className="nav-sub__list">
                          <Link to="/products" className={subActive('all') ? 'is-active' : ''} viewTransition>
                            <span className="nav-sub__thumb">
                              <LayoutGrid size={16} aria-hidden="true" />
                            </span>
                            <span className="nav-sub__label">All products</span>
                            {countIn('all') != null && <span className="nav-sub__count">{countIn('all')}</span>}
                          </Link>
                          {data.categories.map((category) => (
                            <Link
                              key={category.id}
                              to={`/products?category=${category.id}`}
                              className={subActive(category.id) ? 'is-active' : ''}
                              viewTransition
                            >
                              <img src={category.image} alt="" />
                              <span className="nav-sub__label">{category.label}</span>
                              {countIn(category.id) != null && (
                                <span className="nav-sub__count">{countIn(category.id)}</span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={link.to === '/' ? 'nav-links__home' : undefined}
                    viewTransition
                  >
                    <LinkIcon to={link.to} />
                    <span className="nav-link__label">{link.label}</span>
                  </NavLink>
                ),
              )}
            </div>

            <div className="nav-links__contact">
              <button type="button" className="button button--block" onClick={requestQuote}>
                Request a quote <ArrowRight size={16} aria-hidden="true" />
              </button>
              <div className="drawer-actions">
                <a className="drawer-action" href={company.phoneHref}>
                  <span className="drawer-action__icon">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  <span className="drawer-action__text">
                    <small>Call</small>
                    <b>{company.phone}</b>
                  </span>
                </a>
                <a className="drawer-action" href={`mailto:${company.email}`}>
                  <span className="drawer-action__icon">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <span className="drawer-action__text">
                    <small>Email</small>
                    <b>{company.email}</b>
                  </span>
                </a>
                {whatsapp && (
                  <a className="drawer-action" href={whatsapp} target="_blank" rel="noopener noreferrer">
                    <span className="drawer-action__icon drawer-action__icon--whatsapp">
                      <WhatsAppIcon size={16} />
                    </span>
                    <span className="drawer-action__text">
                      <small>WhatsApp</small>
                      <b>Chat with the team</b>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </nav>
          </div>

          <div className="nav-actions">
            <button type="button" className="button button--small" onClick={requestQuote}>
              Request a quote <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={toggleMenu}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div className={`nav-backdrop ${open ? 'is-visible' : ''}`} onClick={closeMenu} aria-hidden="true" />
    </>
  );
}
