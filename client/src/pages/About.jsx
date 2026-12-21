import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Counter from '../components/Counter.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { company, milestones, partners, stats, team, values } from '../data/site.js';

export default function About() {
  const [years] = stats;

  return (
    <>
      <title>About | KEE</title>
      <meta
        name="description"
        content="KEE is a Hyderabad manufacturer of electrical panels, poles, enclosures and engineered steel structures, serving consultants, EPC contractors and utilities across India."
      />
      <PageHero
        eyebrow="About KEE"
        image="/assets/panel-builder.jpg"
        title={
          <>
            Engineering quality.
            <br />
            Building trust.
          </>
        }
        text="A Hyderabad manufacturer of electrical panels, poles, enclosures and engineered steel structures."
      />

      <section className="section section--paper">
        <div className="container two-col">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2>Built for the real demands of infrastructure.</h2>
            <p className="lead">
              {company.short} combines practical fabrication capability with disciplined engineering to make dependable
              electrical and infrastructure products.
            </p>
            <p>
              We work alongside consultants, EPC contractors, utilities and project owners — from design review through
              fabrication, assembly, testing and dispatch. Every system is built in our own Hyderabad workshop, so design
              intent, material quality and final performance stay aligned.
            </p>
            <Link className="text-link" to="/manufacturing" viewTransition>
              See how we manufacture <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <figure className="image-stack">
              <img src="/assets/workshop.jpg" alt="KEE fabrication workshop" loading="lazy" />
              <img src="/assets/panel-components.jpg" alt="Components fitted inside a KEE panel" loading="lazy" />
              <figcaption className="image-stack__badge">
                <strong>
                  {years.value}
                  {years.suffix}
                </strong>
                <span>years of fabrication experience</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section--ground">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Who we work with"
              title="Partners across the project lifecycle."
              text="Whoever is specifying, buying or installing, we speak their language."
            />
          </Reveal>
          <div className="partner-grid">
            {partners.map((partner, i) => (
              <Reveal key={partner.title} delay={i * 80}>
                <article className="partner-card">
                  <span className="partner-card__icon">
                    <Icon name={partner.icon} size={22} />
                  </span>
                  <h3>{partner.title}</h3>
                  <p>{partner.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What drives us"
              title="Three principles behind every system we ship."
              text="The same standards apply whether it is a single starter panel or a pan-India pole order."
            />
          </Reveal>
          <div className="feature-grid">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 100}>
                <article className="feature-card">
                  <span className="feature-card__icon">
                    <Icon name={value.icon} size={24} />
                  </span>
                  <span className="feature-card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {milestones.length > 0 && (
        <section className="section section--ground">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Our journey" title="Milestones along the way." />
            </Reveal>
            <ol className="milestones">
              {milestones.map((item, i) => (
                <Reveal as="li" key={item.year} delay={i * 80}>
                  <span className="milestones__year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Leadership" title="The people behind KEE." />
            </Reveal>
            <div className="team-grid">
              {team.map((person, i) => (
                <Reveal key={person.name} delay={i * 80}>
                  <figure className="team-card">
                    {person.photo && <img src={person.photo} alt={person.name} loading="lazy" />}
                    <figcaption>
                      <b>{person.name}</b>
                      <span>{person.role}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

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

      <CtaBand
        title={
          <>
            Have a drawing or a specification? <span>Let’s engineer it.</span>
          </>
        }
      />
    </>
  );
}
