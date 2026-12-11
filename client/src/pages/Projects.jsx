import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderOpen } from 'lucide-react';
import CtaBand from '../components/CtaBand.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ErrorBlock, SkeletonGrid } from '../components/StatusBlock.jsx';
import { useApi } from '../hooks/useApi.js';
import { live } from '../data/site.js';

export default function Projects() {
  const { data, error, loading, retry } = useApi('/projects');
  const [sector, setSector] = useState('all');

  const sectors = useMemo(() => data?.sectors || [], [data]);
  const names = useMemo(() => Object.fromEntries(sectors.map((s) => [s.id, s.name])), [sectors]);
  const allProjects = useMemo(() => live(data?.projects), [data]);
  const projects = allProjects.filter((p) => sector === 'all' || p.sector === sector);

  return (
    <>
      <title>Projects | KEE</title>
      <meta name="description" content="KEE panels and structures serving industrial, infrastructure, utility and energy projects across India." />
      <PageHero
        eyebrow="Projects & sectors"
        image="/assets/power-lines.jpg"
        title={
          <>
            Delivering power.
            <br />
            Building trust.
          </>
        }
        text="Panels and structures that serve industrial, infrastructure, utility and energy projects across India."
      />

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Where we deliver"
              title="Designed for the environments that keep India moving."
              text="Four sectors, one standard of workmanship."
            />
          </Reveal>
          {loading && <SkeletonGrid count={4} className="industry-grid" height={280} />}
          {error && <ErrorBlock error={error} onRetry={retry} />}
          {data && (
            <div className="industry-grid">
              {sectors.map((s, i) => (
                <Reveal key={s.id} delay={i * 80}>
                  <article className="industry-card">
                    <img src={s.image} alt="" loading="lazy" />
                    <div className="industry-card__body">
                      <span className="industry-card__icon">
                        <Icon name={s.icon} size={20} />
                      </span>
                      <h3>{s.name}</h3>
                      <p>{s.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--ground">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Projects we’ve delivered."
              text="A closer look at panels, poles and structures supplied to sites across India."
            />
          </Reveal>

          {data && allProjects.length > 0 && (
            <div className="filter-tabs" role="tablist" aria-label="Filter projects by sector">
              {[{ id: 'all', name: 'All sectors' }, ...sectors].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={sector === s.id}
                  className={sector === s.id ? 'is-active' : ''}
                  onClick={() => setSector(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {loading && <SkeletonGrid count={6} className="project-grid" height={300} />}
          {projects.length > 0 && (
            <div className="project-grid" key={sector}>
              {projects.map((project, i) => (
                <div key={project.id} className="fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <ProjectCard project={project} sectorName={names[project.sector]} />
                </div>
              ))}
            </div>
          )}
          {data && projects.length === 0 && (
            <div className="empty-state">
              <FolderOpen size={32} aria-hidden="true" />
              <p>
                {allProjects.length
                  ? 'Case studies for this sector are coming soon.'
                  : 'Detailed case studies are being prepared. Ask us for project references relevant to your requirement.'}
              </p>
              <Link className="button button--outline" to="/contact" viewTransition>
                Request references <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <CtaBand title="Planning your next project?" />
    </>
  );
}
