import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock, SkeletonGrid } from '../components/StatusBlock.jsx';
import { useApi } from '../hooks/useApi.js';

export default function Products() {
  const { data, error, loading, retry } = useApi('/products');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const query = params.get('q') || '';

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'all') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const categories = useMemo(() => data?.categories || [], [data]);
  const labels = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories]);
  const active = categories.find((c) => c.id === category);

  const filtered = useMemo(() => {
    if (!data) return [];
    const term = query.trim().toLowerCase();
    return data.products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (!term) return true;
      const haystack = [
        product.name,
        product.summary,
        product.overview,
        ...(product.highlights || []),
        ...(product.applications || []),
        ...(product.features || []).flatMap((feature) => [feature.title, feature.text]),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [data, category, query]);

  const countFor = (id) => (data ? data.products.filter((p) => id === 'all' || p.category === id).length : 0);

  return (
    <>
      <title>{active ? `${active.label} | KEE Products` : 'Products | KEE'}</title>
      <meta
        name="description"
        content="KEE product range — LT, MCC, PCC and APFC panels, lighting and MS poles, solar mounting structures, enclosures and custom fabrication."
      />
      <PageHero
        eyebrow="Products"
        collage={['/assets/utility-pole.jpg', '/assets/panel-builder.jpg', '/assets/panel-components.jpg', '/assets/panel-wiring.jpg']}
        title={
          <>
            Engineered for performance.
            <br />
            Built for reliability.
          </>
        }
        text="Electrical distribution, infrastructure and custom fabrication solutions tailored to every project."
      />

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={active ? 'Category' : 'Complete product range'}
              title={active ? active.label : 'Solutions for power, infrastructure and industry.'}
              text={
                active?.description ||
                'Every product is engineered around the technical, operational and site-specific requirements of your project.'
              }
            />
          </Reveal>

          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter products by category">
              {[{ id: 'all', label: 'All products' }, ...categories].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={category === c.id}
                  className={category === c.id ? 'is-active' : ''}
                  onClick={() => setParam('category', c.id)}
                >
                  {c.label}
                  {data && <span className="filter-tabs__count">{countFor(c.id)}</span>}
                </button>
              ))}
            </div>
            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search products</span>
              <input
                type="search"
                placeholder="Search products…"
                value={query}
                onChange={(event) => setParam('q', event.target.value)}
              />
              {query && (
                <button type="button" onClick={() => setParam('q', '')} aria-label="Clear search">
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          {data && (
            <p className="results-count" aria-live="polite">
              Showing {filtered.length} of {data.products.length} products
            </p>
          )}

          {loading && <SkeletonGrid count={9} height={280} />}
          {error && <ErrorBlock error={error} onRetry={retry} />}
          {data && filtered.length > 0 && (
            <div className="product-grid" key={`${category}-${query}`}>
              {filtered.map((product, i) => (
                <div key={product.id} className="fade-up" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                  <ProductCard product={product} categoryLabel={labels[product.category]} />
                </div>
              ))}
            </div>
          )}
          {data && filtered.length === 0 && (
            <div className="empty-state">
              <p>No products match “{query}”.</p>
              <button
                type="button"
                className="button button--outline"
                onClick={() => setParams({}, { replace: true, preventScrollReset: true })}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        eyebrow="Not seeing it listed?"
        title="We fabricate to your drawings."
        text="Share your specification sheet or drawings and we’ll engineer a solution around it."
      />
    </>
  );
}
