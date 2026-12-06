import { CheckCircle2 } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import Gallery from '../components/Gallery.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { capabilities, gallery, processSteps, standards } from '../data/site.js';

export default function Manufacturing() {
  return (
    <>
      <title>Manufacturing | KEE</title>
      <meta
        name="description"
        content="Controlled fabrication and thorough inspection at KEE — in-house design, CNC sheet-metal, powder coating, assembly and testing, from raw material to final dispatch."
      />
      <PageHero
        eyebrow="Manufacturing"
        image="/assets/panel-components.jpg"
        title={
          <>
            Precision in every step.
            <br />
            Perfection in every panel.
          </>
        }
        text="Controlled fabrication and thorough inspection, from raw material to final dispatch."
      />

      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Our process"
              title="From drawing to dispatch in four disciplined stages."
              text="Each stage has its own checks, so nothing moves forward until it is right."
            />
          </Reveal>
          <ol className="timeline">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110} className="timeline__step">
                <span className="timeline__dot">
                  <Icon name={step.icon} size={22} />
                </span>
                <span className="timeline__num">Step {String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container two-col">
          <Reveal>
            <figure className="image-stack">
              <img src="/assets/workshop.jpg" alt="Electrical panel fabrication in the KEE workshop" loading="lazy" />
              <img src="/assets/panel-wiring.jpg" alt="Control panel wiring" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Quality at the core</p>
            <h2>A disciplined path from drawing to dispatch.</h2>
            <p className="lead">Our process keeps the design intent, material quality and final performance aligned.</p>
            <ul className="check-list">
              {capabilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={20} aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--ground">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Inside the facility"
              title="See the work up close."
              text="Fabrication, wiring and finished systems from our Hyderabad workshop."
            />
          </Reveal>
          <Reveal>
            <Gallery items={gallery.slice(0, 4)} />
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Standards we build to"
              title="Certified processes. Tested results."
              text="Our assemblies are designed and inspected against recognised Indian and international standards."
            />
          </Reveal>
          <div className="standard-cards">
            {standards.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="standard-card">
                  <span className="standard-card__icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <b>{item.title}</b>
                  <span>{item.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Factory visits welcome"
        title="Want to inspect our facility?"
        text="Factory visits and witness testing can be arranged on request."
      />
    </>
  );
}
