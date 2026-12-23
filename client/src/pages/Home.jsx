import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BadgeCheck, CheckCircle2, Expand, Quote } from 'lucide-react';
import Counter from '../components/Counter.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import Gallery from '../components/Gallery.jsx';
import Icon from '../components/Icon.jsx';
import Lightbox from '../components/Lightbox.jsx';
import PlaceholderBadge from '../components/PlaceholderBadge.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock, SkeletonGrid } from '../components/StatusBlock.jsx';
import { useQuote } from '../components/QuoteModal.jsx';
import { useApi } from '../hooks/useApi.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import {
  certificates,
  clients,
  company,
  faqs,
  gallery,
  live,
  processSteps,
  standards,
  stats,
  testimonials,
  whyUs,
} from '../data/site.js';

const heroPoints = ['IEC 61439 / IS 8623 assemblies', 'Witness testing on request', 'Pan-India delivery'];

const heroSlides = [
  { src: '/assets/panel-builder.jpg', alt: 'Technician testing the wiring of an electrical panel' },
  { src: '/assets/panel-wiring.jpg', alt: 'Control panel with wired components' },
  { src: '/assets/solar-field.jpg', alt: 'Solar panels on mounting structures' },
];

function HeroCarousel({ interval = 5000 }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % heroSlides.length), interval);
    return () => clearTimeout(timer);
  }, [active, paused, reducedMotion, interval]);

  return (
    <div
      className="hero__frame"
      role="group"
      aria-roledescription="carousel"
      aria-label="KEE at work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {heroSlides.map((slide, i) => (
        <img
          key={slide.src}
          className={`hero__shot${i === active ? ' is-active' : ''}`}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i === active ? undefined : 'true'}
          fetchPriority={i === 0 ? 'high' : undefined}
          loading={i === 0 ? undefined : 'lazy'}
        />
      ))}
      <div className="hero__dots">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${i + 1} of ${heroSlides.length}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const { openQuote } = useQuote();
  const [years] = stats;
  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__layout">
        <div className="hero__copy">
          <p className="hero__badge hero-reveal">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Electrical panels · Poles · Structures</span>
          </p>
          <h1 className="hero-title hero-reveal">
            Engineering solutions that power <span className="text-gradient">India’s infrastructure.</span>
          </h1>
          <p className="hero__lead hero-reveal hero-reveal--late">
            Trusted fabrication for electrical distribution, infrastructure and energy projects — designed, built and
            tested in Hyderabad, delivered across India.
          </p>
          <div className="actions hero-reveal hero-reveal--last">
            <button type="button" className="button button--accent button--lg" onClick={() => openQuote()}>
              Request a quote <ArrowRight size={17} aria-hidden="true" />
            </button>
            <Link className="button button--ghost button--lg" to="/products" viewTransition>
              Explore products
            </Link>
          </div>
          <ul className="hero__points hero-reveal hero-reveal--last">
            {heroPoints.map((point) => (
              <li key={point}>
                <CheckCircle2 size={16} aria-hidden="true" /> {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__bento hero-reveal hero-reveal--late">
          <HeroCarousel />
          <div className="hero__card hero__card--stat">
            <strong>
              {years.value}
              {years.suffix}
            </strong>
            <span>{years.label.toLowerCase()} in electrical fabrication</span>
          </div>
          <div className="hero__card hero__card--cert">
            <BadgeCheck size={22} aria-hidden="true" />
            <span>
              <b>ISO 9001:2015</b>
              Certified quality system
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Standards() {
  return (
    <section className="standards-band" aria-labelledby="home-standards-title">
      <div className="container">
        <Reveal className="standards-band__intro">
          <p className="eyebrow">Standards & certifications</p>
          <h2 id="home-standards-title">Built and tested to the codes your project specifies.</h2>
          <p>Quality systems, assembly standards and enclosure ratings that sit behind every KEE delivery.</p>
        </Reveal>
        <ul className="standards-band__grid">
          {standards.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70}>
              <span className="standards-band__icon">
                <Icon name={item.icon} size={20} />
              </span>
              <div>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Categories() {
  const { data, error, loading, retry } = useApi('/products');

  return (
    <section className="section section--paper">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="What we make"
            title="Built to perform. Designed around your requirements."
            text="Electrical panels, poles, structures and custom fabrication — engineered for the technical and site conditions of every project."
          >
            <Link className="text-link" to="/products" viewTransition>
              View all {data ? data.products.length : ''} products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </SectionHeading>
        </Reveal>
        {loading && <SkeletonGrid count={4} className="category-grid" height={320} />}
        {error && <ErrorBlock error={error} onRetry={retry} />}
        {data && (
          <div className="category-grid">
            {data.categories.map((category, i) => {
              const items = data.products.filter((p) => p.category === category.id);
              return (
                <Reveal key={category.id} delay={i * 80}>
                  <Link className="category-card" to={`/products?category=${category.id}`} viewTransition>
                    <img src={category.image} alt="" loading="lazy" />
                    <div className="category-card__body">
                      <span className="category-card__count">{items.length} products</span>
                      <h3>{category.label}</h3>
                      <ul>
                        {items.slice(0, 4).map((p) => (
                          <li key={p.id}>{p.name}</li>
                        ))}
                        {items.length > 4 && <li>+{items.length - 4} more</li>}
                      </ul>
                    </div>
                    <span className="category-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-band" aria-label="Company track record">
      <Reveal className="container stats-band__grid">
        {stats.map((stat) => (
          <div key={stat.label}>
            <Counter value={stat.value} suffix={stat.suffix} />
            <span>{stat.label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="section section--ground">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Why KEE"
            title="One accountable partner from drawing to dispatch."
            text="The reasons consultants, contractors and utilities keep coming back."
          />
        </Reveal>
        <div className="bento">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 80} className={item.wide ? 'bento__cell--wide' : ''}>
              <article className={`bento__card ${item.image ? 'bento__card--image' : ''}`}>
                {item.image && <img src={item.image} alt="" loading="lazy" />}
                <span className="bento__icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal>
          <SectionHeading
            light
            eyebrow="How we work"
            title="From drawing to dispatch in four disciplined stages."
            text="Each stage has its own checks, so nothing moves forward until it is right."
          >
            <Link className="text-link text-link--light" to="/manufacturing" viewTransition>
              Inside our manufacturing <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </SectionHeading>
        </Reveal>
        <ol className="timeline">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110} className="timeline__step">
              <span className="timeline__dot">
                <Icon name={step.icon} size={28} />
              </span>
              <span className="timeline__num">Step {String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Industries() {
  const { data, error } = useApi('/projects');
  if (error) return null;

  return (
    <section className="section section--paper">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Industries we serve"
            title="Designed for the environments that keep India moving."
            text="Four sectors, one standard of workmanship."
          >
            <Link className="text-link" to="/projects" viewTransition>
              See our projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </SectionHeading>
        </Reveal>
        {!data && <SkeletonGrid count={4} className="industry-grid" height={300} />}
        {data && (
          <div className="industry-grid">
            {data.sectors.map((sector, i) => (
              <Reveal key={sector.id} delay={i * 80}>
                <article className="industry-card">
                  <img src={sector.image} alt="" loading="lazy" />
                  <div className="industry-card__body">
                    <span className="industry-card__icon">
                      <Icon name={sector.icon} size={20} />
                    </span>
                    <h3>{sector.name}</h3>
                    <p>{sector.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function WorkGallery() {
  return (
    <section className="section section--ground">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Our work"
            title="From the workshop floor to the field."
            text="A look at fabrication, wiring and finished systems from KEE’s workshop and project sites."
          />
        </Reveal>
        <Reveal>
          <Gallery items={gallery} />
        </Reveal>
      </div>
    </section>
  );
}

function Trust() {
  const [open, setOpen] = useState(null);
  const certs = live(certificates);
  const logos = live(clients);
  const quotes = live(testimonials);
  if (!certs.length && !logos.length && !quotes.length) return null;

  const certItems = certs.map((c) => ({ src: c.src, alt: c.name, caption: c.name }));

  return (
    <section className="section section--paper">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Certified & trusted"
            title="Approved to the standards your project demands."
            text="The certifications, approvals and clients behind the systems we build."
          />
        </Reveal>

        {certs.length > 0 && (
          <div className="cert-grid">
            {certs.map((cert, i) => (
              <Reveal key={cert.src} delay={i * 80}>
                <figure className="cert-card">
                  <button type="button" onClick={() => setOpen(i)} aria-label={`View ${cert.name}`}>
                    <img src={cert.src} alt={cert.name} loading="lazy" />
                    <span className="cert-card__zoom" aria-hidden="true">
                      <Expand size={18} />
                    </span>
                    <PlaceholderBadge show={cert.placeholder} />
                  </button>
                  <figcaption>{cert.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
        <Lightbox items={certItems} index={open} onClose={() => setOpen(null)} onChange={setOpen} />

        {quotes.length > 0 && (
          <div className="testimonial-grid">
            {quotes.map((item, i) => (
              <Reveal key={item.name} delay={i * 80}>
                <figure className="testimonial">
                  <Quote size={28} aria-hidden="true" />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <b>{item.name}</b>
                    <span>{[item.role, item.company].filter(Boolean).join(', ')}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        {logos.length > 0 && (
          <>
            <p className="trust__label">
              Trusted by <PlaceholderBadge show={logos.some((c) => c.placeholder)} />
            </p>
            <div className="client-marquee">
              <div className="client-marquee__track">
                {[...logos, ...logos].map((client, i) => (
                  <img key={i} src={client.src} alt={i < logos.length ? client.name : ''} loading="lazy" />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="section section--ground">
      <div className="container faq-layout">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2>Questions buyers ask us most.</h2>
          <p className="lead">Can’t find what you’re looking for? Our engineers are happy to help.</p>
          <div className="actions">
            <Link className="button" to="/contact" viewTransition>
              Ask a question <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Faq items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <title>{`${company.short} | Electrical panels, poles & structures manufacturer in Hyderabad`}</title>
      <meta name="description" content={company.description} />
      <meta property="og:title" content={`${company.name} — Engineering quality. Building trust.`} />
      <meta property="og:description" content={company.description} />
      <Hero />
      <Standards />
      <Stats />
      <Categories />
      <WhyUs />
      <Process />
      <Industries />
      <WorkGallery />
      <Trust />
      <FaqSection />
      <CtaBand />
    </>
  );
}
