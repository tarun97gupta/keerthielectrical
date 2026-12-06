import { MapPin } from 'lucide-react';
import PlaceholderBadge from './PlaceholderBadge.jsx';

export default function ProjectCard({ project, sectorName }) {
  const meta = [
    ['Client', project.client],
    ['Scope', project.scope],
    ['Year', project.year],
  ];

  return (
    <article className="project-card">
      <div className="project-card__media">
        <img src={project.image} alt={project.name} loading="lazy" />
        {sectorName && <span className="project-card__tag">{sectorName}</span>}
        <PlaceholderBadge show={project.placeholder} />
      </div>
      <div className="project-card__body">
        <span className="project-card__location">
          <MapPin size={14} aria-hidden="true" /> {project.location}
        </span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <dl>
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
