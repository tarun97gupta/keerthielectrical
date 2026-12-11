import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Download, FileText, Phone } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import Icon, { WhatsAppIcon } from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock } from '../components/StatusBlock.jsx';
import NotFound from './NotFound.jsx';
import { useQuote } from '../components/QuoteModal.jsx';
import { useApi } from '../hooks/useApi.js';
import { company, processSteps, whatsappLink } from '../data/site.js';

function useActiveSection(ids, slug) {
  const key = ids.join('|');
  const [active, setActive] = useState(ids[0] || '');

  useEffect(() => {
    const list = key ? key.split('|') : [];
    setActive(list[0] || '');

    const update = () => {
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height || 66;
      const nav = document.querySelector('.product-nav')?.getBoundingClientRect().height || 48;
      const line = header + nav + 8;
      let current = list[0] || '';
      for (const id of list) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= line) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [slug, key]);

  return active;
}

function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const current = images[index];
  if (!current) return null;

  const select = (next) => {
    const wrapped = (next + images.length) % images.length;
    setIndex(wrapped);
    tabs.current[wrapped]?.focus();
  };

  return (
    <figure className="product-gallery hero-reveal hero-reveal--late">
      <div className="product-gallery__frame">
        <img src={current.src} alt={current.alt || name} fetchPriority={index === 0 ? 'high' : 'auto'} />
      </div>
      {current.caption && <figcaption>{current.caption}</figcaption>}
      {images.length > 1 && (
        <div
          className="product-gallery__thumbs"
          role="tablist"
          aria-label={`${name} photos`}
          style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              select(index + 1);
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              select(index - 1);
            }
          }}
        >
          {images.map((image, i) => (
            <button
              key={image.src}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={image.caption || `Photo ${i + 1} of ${images.length}`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
            >
              <img src={image.src} alt="" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}

function ProductView({ product, catalog }) {
  const { openQuote } = useQuote();
  const category = catalog.categories.find((item) => item.id === product.category);
  const index = catalog.products.findIndex((item) => item.id === product.id);
  const previous = catalog.products[index - 1];
  const next = catalog.products[index + 1];
  const related = catalog.products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const images = product.gallery?.length
    ? product.gallery
    : product.image || category?.image
      ? [{ src: product.image || category?.image, alt: product.name }]
      : [];
  const features = product.features?.length
    ? product.features
    : (product.highlights || []).map((item) => ({ title: item, text: '' }));
  const sections = [
    { id: 'overview', label: 'Overview' },
    features.length && { id: 'features', label: 'Features' },
    product.applications?.length && { id: 'applications', label: product.applicationsLabel || 'Applications' },
    product.specs?.length && { id: 'specifications', label: product.specsLabel || 'Specifications' },
    { id: 'delivery', label: 'Delivery' },
    product.faqs?.length && { id: 'questions', label: 'Questions' },
  ].filter(Boolean);
  const active = useActiveSection(
    sections.map((section) => section.id),
    product.slug,
  );
  const whatsapp = whatsappLink(`Hello KEE, I would like a quote for ${product.name}.`);
  const number = String(product.id).padStart(2, '0');
  const total = String(catalog.products.length).padStart(2, '0');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${company.url}/products` },
      category && {
        '@type': 'ListItem',
        position: 3,
        name: category.label,
        item: `${company.url}/products?category=${encodeURIComponent(category.id)}`,
      },
      {
        '@type': 'ListItem',
        position: category ? 4 : 3,
        name: product.name,
        item: `${company.url}/products/${product.slug}`,
      },
    ].filter(Boolean),
  };

  return (
    <>
      <title>{`${product.name} | KEE`}</title>
      <meta name="description" content={product.summary} />
      <meta property="og:title" content={`${product.name} — ${company.name}`} />
      <meta property="og:description" content={product.summary} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      <article>
        <header className="product-stage">
          <div className={`container product-stage__grid${images.length ? '' : ' product-stage__grid--solo'}`}>
            <div className="hero-reveal">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link to="/" viewTransition>
                  Home
                </Link>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to="/products" viewTransition>
                  Products
                </Link>
                {category && (
                  <>
                    <ChevronRight size={14} aria-hidden="true" />
                    <Link to={`/products?category=${category.id}`} viewTransition>
                      {category.label}
                    </Link>
                  </>
                )}
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{product.name}</span>
              </nav>
              <p className="product-kicker">
                Product {number} <span aria-hidden="true">/</span> {total}
              </p>
              <h1>{product.name}</h1>
              <p className="product-stage__summary">{product.summary}</p>
              {product.facts?.length > 0 && (
                <dl className="product-facts">
                  {product.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="actions product-stage__actions">
                <button type="button" className="button button--accent" onClick={() => openQuote({ productSlug: product.slug })}>
                  Request a quote <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a className="button button--outline" href={company.phoneHref}>
                  <Phone size={16} aria-hidden="true" /> {company.phone}
                </a>
              </div>
              <p className="product-stage__note">Estimation desk replies {company.responseTime}.</p>
            </div>
            {images.length > 0 && <ProductGallery key={product.slug} images={images} name={product.name} />}
          </div>
        </header>

        <nav className="product-nav" aria-label="On this page">
          <div className="container product-nav__scroller">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                onClick={() => {
                  const node = document.getElementById(section.id);
                  if (!node) return;
                  node.tabIndex = -1;
                  window.requestAnimationFrame(() => node.focus({ preventScroll: true }));
                }}
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="section section--paper product-body">
          <div className="container product-layout">
            <div className="product-layout__main">
              <section id="overview" className="product-section" aria-labelledby="overview-title">
                <h2 id="overview-title">Overview</h2>
                <p>{product.overview || product.summary}</p>
              </section>

              {features.length > 0 && (
                <section id="features" className="product-section" aria-labelledby="features-title">
                  <h2 id="features-title">Features</h2>
                  <div className="detail-features">
                    {features.map((feature) => (
                      <article key={feature.title}>
                        <h3>{feature.title}</h3>
                        {feature.text && <p>{feature.text}</p>}
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {product.applications?.length > 0 && (
                <section id="applications" className="product-section" aria-labelledby="applications-title">
                  <h2 id="applications-title">{product.applicationsHeading || 'Applications'}</h2>
                  <ul className="use-grid">
                    {product.applications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {product.specs?.length > 0 && (
                <section id="specifications" className="product-section" aria-labelledby="specs-title">
                  <h2 id="specs-title">{product.specsHeading || 'Specifications'}</h2>
                  <div className="spec-table">
                    <table>
                      <caption className="sr-only">{product.name} specifications</caption>
                      <tbody>
                        {product.specs.map(([label, value]) => (
                          <tr key={label}>
                            <th scope="row">{label}</th>
                            <td>{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {product.specNote && <p className="spec-note">{product.specNote}</p>}
                </section>
              )}

              <section id="delivery" className="product-section" aria-labelledby="delivery-title">
                <h2 id="delivery-title">How it is delivered</h2>
                <p>Every order follows the same path, from the drawing you approve to dispatch from Hyderabad.</p>
                <ol className="deliver-steps">
                  {processSteps.map((step, stepIndex) => (
                    <li key={step.title}>
                      <span>{String(stepIndex + 1).padStart(2, '0')}</span>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {product.faqs?.length > 0 && (
                <section id="questions" className="product-section" aria-labelledby="questions-title">
                  <h2 id="questions-title">Questions</h2>
                  <Faq items={product.faqs} />
                </section>
              )}
            </div>

            <aside className="product-layout__aside" aria-label="Quotation">
              <div className="quote-card">
                <span className="quote-card__icon">
                  <Icon name={product.icon} size={26} />
                </span>
                <h2 className="quote-card__heading">Get a quotation</h2>
                <p>Share the points below. The estimation desk responds {company.responseTime}.</p>
                <button type="button" className="button button--block" onClick={() => openQuote({ productSlug: product.slug })}>
                  Request a quote <ArrowRight size={16} aria-hidden="true" />
                </button>
                {whatsapp && (
                  <a className="quote-card__whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={18} /> Quote on WhatsApp
                  </a>
                )}
                {product.quoteNeeds?.length > 0 && (
                  <div className="quote-card__needs">
                    <b>Useful to include</b>
                    <ul>
                      {product.quoteNeeds.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="quote-card__doc">
                  <FileText size={18} aria-hidden="true" />
                  {product.datasheet ? (
                    <a href={product.datasheet} download>
                      Download datasheet <Download size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span>Datasheets and GA drawings are issued with the quotation, or on request.</span>
                  )}
                </div>
              </div>
              {product.assurances?.length > 0 && (
                <ul className="assurance-row">
                  {product.assurances.map((item) => (
                    <li key={item.title}>
                      <Icon name={item.icon} size={15} />
                      {item.title}
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section section--ground">
            <div className="container">
              <SectionHeading
                eyebrow="Related"
                title={category ? `More ${category.label.toLowerCase()}` : 'Related products'}
                text="Each of these has its own page, with the ratings and applications for that product."
              />
              <div className="product-grid">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} categoryLabel={category?.label} showHighlights={false} />
                ))}
              </div>
            </div>
          </section>
        )}

        <nav className="product-pager-wrap" aria-label="More products">
          <div className="container product-pager">
            {previous ? (
              <Link className="product-pager__link" to={`/products/${previous.slug}`} viewTransition>
                <span>
                  <ArrowLeft size={14} aria-hidden="true" /> Previous
                </span>
                <b>{previous.name}</b>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next ? (
              <Link className="product-pager__link product-pager__link--next" to={`/products/${next.slug}`} viewTransition>
                <span>
                  Next <ArrowRight size={14} aria-hidden="true" />
                </span>
                <b>{next.name}</b>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
          </div>
        </nav>
      </article>

      <CtaBand
        productSlug={product.slug}
        title={product.slug === 'custom-solutions' ? undefined : `Need ${product.name} for your project?`}
      />
    </>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { data, error, loading, retry } = useApi('/products');

  if (loading) return <div className="page-loading skeleton" aria-busy="true" aria-label="Loading product" />;
  if (error) {
    return (
      <section className="section">
        <div className="container">
          <ErrorBlock error={error} onRetry={retry} />
        </div>
      </section>
    );
  }

  const product = data.products.find((item) => item.slug === slug);
  if (!product) return <NotFound />;
  return <ProductView key={product.slug} product={product} catalog={data} />;
}
