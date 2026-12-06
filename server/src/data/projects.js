// To add a real project, drop a photo into client/public/assets/projects/ (landscape,
// around 1200x800), fill in the fields below and remove `placeholder: true`.
// Placeholder entries are only shown on the development server.

export const sectors = [
  {
    id: 'industrial',
    name: 'Commercial & industrial',
    icon: 'factory',
    image: '/assets/panel-wiring.jpg',
    description: 'Reliable distribution systems for facilities where uptime and safety are non-negotiable.',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    icon: 'building',
    image: '/assets/utility-pole.jpg',
    description: 'Lighting poles and electrical solutions for public projects built at scale.',
  },
  {
    id: 'renewable',
    name: 'Renewable energy',
    icon: 'sun',
    image: '/assets/solar-field.jpg',
    description: 'Solar mounting structures designed for durable field performance.',
  },
  {
    id: 'utilities',
    name: 'Utilities',
    icon: 'zap',
    image: '/assets/power-lines.jpg',
    description: 'Distribution equipment prepared for the requirements of field installation.',
  },
];

const template = {
  name: 'Project name',
  description: 'One or two lines describing the scope of supply and what made the job notable.',
  client: '—',
  location: '—',
  scope: '—',
  year: '—',
  placeholder: true,
};

export const projects = [
  { ...template, id: 1, sector: 'industrial', image: '/assets/projects/project-01.jpg' },
  { ...template, id: 2, sector: 'infrastructure', image: '/assets/projects/project-02.jpg' },
  { ...template, id: 3, sector: 'renewable', image: '/assets/projects/project-03.jpg' },
  { ...template, id: 4, sector: 'utilities', image: '/assets/projects/project-04.jpg' },
  { ...template, id: 5, sector: 'industrial', image: '/assets/projects/project-05.jpg' },
  { ...template, id: 6, sector: 'infrastructure', image: '/assets/projects/project-06.jpg' },
];
