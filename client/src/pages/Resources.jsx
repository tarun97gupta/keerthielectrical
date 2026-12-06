import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock, SkeletonGrid } from '../components/StatusBlock.jsx';
import { useApi } from '../hooks/useApi.js';

export default function Resources() {
  const { data, error, loading, retry } = useApi('/resources');

  return (
    <>
      <title>Resources | KEE</title>
      <meta name="description" content="KEE catalogues, datasheets and technical notes to support specification and procurement." />
      <PageHero
        eyebrow="Resources"
        image="/assets/solar-field.jpg"
        title={
          <>
            Catalogues, datasheets
            <br />
            &amp; technical notes.
          </>
        }
        text="Product information to help your engineering, specification and procurement process."
      />

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Technical library"
              title="Find the information you need."
              text="Download a document directly, or request it and our team will email it along with any project-specific data you need."
            />
          </Reveal>
          {loading && <SkeletonGrid count={4} className="resource-grid" height={200} />}
          {error && <ErrorBlock error={error} onRetry={retry} />}
          {data && (
            <div className="resource-grid">
              {data.resources.map((resource, i) => (
                <Reveal key={resource.id} delay={(i % 2) * 90}>
                  <article className="resource-card">
                    <span className="resource-card__icon">
                      <FileText size={24} aria-hidden="true" />
                    </span>
                    <div className="resource-card__body">
                      <span className="resource-card__type">{resource.type}</span>
                      <h3>{resource.title}</h3>
                      <p>{resource.description}</p>
                    </div>
                    {resource.file ? (
                      <a className="resource-card__action" href={resource.file} download>
                        Download PDF <Download size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link className="resource-card__action" to={`/contact?resource=${resource.id}`} viewTransition>
                        Request PDF <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        eyebrow="Need something specific?"
        title="Ask our engineering team."
        text="Drawings, test reports or compliance documents for a specific product — we’re happy to help."
      />
    </>
  );
}
