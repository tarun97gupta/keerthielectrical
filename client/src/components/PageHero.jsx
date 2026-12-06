import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, text, image, collage, crumbs = [], children }) {
  return (
    <section className={`page-hero ${collage ? 'page-hero--collage' : ''}`}>
      <div className="page-hero__media" aria-hidden="true">
        {collage
          ? collage.map((src) => <img key={src} src={src} alt="" />)
          : image && <img src={image} alt="" fetchPriority="high" />}
      </div>
      <div className="page-hero__grid" aria-hidden="true" />
      <div className="container page-hero__content">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/" viewTransition>
            Home
          </Link>
          {crumbs.map((crumb) => (
            <Fragment key={crumb.to}>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={crumb.to} viewTransition>
                {crumb.label}
              </Link>
            </Fragment>
          ))}
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{eyebrow}</span>
        </nav>
        <h1 className="hero-reveal">{title}</h1>
        {text && <p className="page-hero__text hero-reveal hero-reveal--late">{text}</p>}
        {children}
      </div>
    </section>
  );
}
