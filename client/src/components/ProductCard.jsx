import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Icon from './Icon.jsx';
import { useQuote } from './QuoteModal.jsx';

export default function ProductCard({ product, categoryLabel, showHighlights = true }) {
  const { openQuote } = useQuote();
  const number = String(product.id).padStart(2, '0');
  const isCustom = product.slug === 'custom-solutions';

  return (
    <article className="product-card">
      <div className="product-card__top">
        <span className="product-card__icon">
          <Icon name={product.icon} size={24} />
        </span>
        {categoryLabel && <span className="product-card__category">{categoryLabel}</span>}
        <span className="product-card__number">{number}</span>
      </div>
      <h3>
        <Link to={`/products/${product.slug}`} className="product-card__link" viewTransition>
          {product.name}
        </Link>
      </h3>
      <p>{product.summary}</p>
      {showHighlights && product.highlights?.length > 0 && (
        <ul className="product-card__highlights">
          {product.highlights.map((item) => (
            <li key={item}>
              <Check size={15} aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
      )}
      <div className="product-card__footer">
        <span className="product-card__more">
          View details <ArrowUpRight size={16} aria-hidden="true" />
        </span>
        <button type="button" className="product-card__quote" onClick={() => openQuote({ productSlug: product.slug })}>
          {isCustom ? 'Discuss' : 'Get quote'} <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
