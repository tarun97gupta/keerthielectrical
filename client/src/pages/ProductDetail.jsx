import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, FileText, Phone } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import Icon, { WhatsAppIcon } from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock } from '../components/StatusBlock.jsx';
import NotFound from './NotFound.jsx';
import { useQuote } from '../components/QuoteModal.jsx';
import { useApi } from '../hooks/useApi.js';
import { company, processSteps, standards, whatsappLink } from '../data/site.js';

export default function ProductDetail() {
  const { slug } = useParams();
  const { openQuote } = useQuote();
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

  const product = data.products.find((p) => p.slug === slug);
  if (!product) return <NotFound />;

  const category = data.categories.find((c) => c.id === product.category);
  const related = data.products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const whatsapp = whatsappLink(`Hello KEE, I would like a quote for ${product.name}.`);

  return (
    <>
      <title>{`${product.name} | KEE`}</title>
      <meta name="description" content={product.summary} />
      <meta property="og:title" content={`${product.name} — ${company.name}`} />
      <meta property="og:description" content={product.summary} />
      <PageHero
        eyebrow={product.name}
        crumbs={[{ to: '/products', label: 'Products' }]}
        image={product.image || category?.image}
        title={product.name}
        text={product.summary}
      >
        <div className="actions hero-reveal hero-reveal--last">
          <button type="button" className="button button--accent" onClick={() => openQuote({ productSlug: product.slug })}>
            Request a quote <ArrowRight size={16} aria-hidden="true" />
          </button>
          {category && (
            <Link className="button button--ghost" to={`/products?category=${category.id}`} viewTransition>
              More {category.label.toLowerCase()}
            </Link>
          )}
        </div>
      </PageHero>

      <section className="section section--paper">
        <div className="container product-detail">
          <div className="product-detail__main">
            <Reveal>
              <p className="eyebrow">Key features</p>
              <h2>Engineered around your requirement.</h2>
              <ul className="feature-list">
                {product.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={20} aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {product.applications?.length > 0 && (
              <Reveal>
                <h3 className="product-detail__subhead">Typical applications</h3>
                <ul className="chip-list">
                  {product.applications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            )}

            {product.specs?.length > 0 && (
              <Reveal>
                <h3 className="product-detail__subhead">Technical specifications</h3>
                <div className="spec-table">
                  <table>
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
              </Reveal>
            )}

            <Reveal>
              <h3 className="product-detail__subhead">How we deliver it</h3>
              <ol className="mini-steps">
                {processSteps.map((step, i) => (
                  <li key={step.title}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <b>{step.title}</b>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <aside className="product-detail__aside">
            <div className="quote-card">
              <span className="quote-card__icon">
                <Icon name={product.icon} size={26} />
              </span>
              <h3>Get a quotation</h3>
              <p>Share your ratings, quantity and site details. Our estimation desk responds {company.responseTime}.</p>
              <button type="button" className="button button--block" onClick={() => openQuote({ productSlug: product.slug })}>
                Request a quote <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a className="button button--outline button--block" href={company.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {company.phone}
              </a>
              {whatsapp && (
                <a className="quote-card__whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Quote on WhatsApp
                </a>
              )}
              <div className="quote-card__doc">
                <FileText size={18} aria-hidden="true" />
                {product.datasheet ? (
                  <a href={product.datasheet} download>
                    Download datasheet <Download size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span>Datasheets and GA drawings available on request.</span>
                )}
              </div>
            </div>
            <ul className="standards-mini">
              {standards.slice(0, 4).map((item) => (
                <li key={item.title}>
                  <Icon name={item.icon} size={18} />
                  <span>
                    <b>{item.title}</b> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--ground">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Related products" title={`More from ${category?.label.toLowerCase()}.`} />
            </Reveal>
            <div className="product-grid">
              {related.map((item, i) => (
                <Reveal key={item.id} delay={i * 80}>
                  <ProductCard product={item} categoryLabel={category?.label} showHighlights={false} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        productSlug={product.slug}
        title={product.category === 'custom' ? undefined : `Need ${product.name} for your project?`}
      />
    </>
  );
}
