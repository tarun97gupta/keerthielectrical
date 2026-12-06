import { Link } from 'react-router-dom';
import { ArrowRight, Unplug } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <title>Page not found | KEE</title>
      <meta name="robots" content="noindex" />
      <section className="not-found">
        <div className="container">
          <span className="not-found__icon" aria-hidden="true">
            <Unplug size={34} />
          </span>
          <p className="eyebrow">Error 404</p>
          <h1>This circuit doesn’t connect.</h1>
          <p>The page you’re looking for has moved or no longer exists.</p>
          <div className="actions">
            <Link className="button" to="/" viewTransition>
              Back to home <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button--outline" to="/products" viewTransition>
              Browse products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
