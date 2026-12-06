import { AlertTriangle, RotateCw } from 'lucide-react';

export function SkeletonGrid({ count = 6, className = 'product-grid', height = 280 }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton" style={{ minHeight: height }} />
      ))}
    </div>
  );
}

export function ErrorBlock({ error, onRetry }) {
  return (
    <div className="error-block" role="alert">
      <AlertTriangle size={28} aria-hidden="true" />
      <div>
        <strong>We couldn’t load this section.</strong>
        <p>{error?.message || 'Please check your connection and try again.'}</p>
      </div>
      {onRetry && (
        <button type="button" className="button button--outline" onClick={onRetry}>
          <RotateCw size={16} aria-hidden="true" /> Try again
        </button>
      )}
    </div>
  );
}
