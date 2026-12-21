// Entries marked `placeholder: true` are shown (with a badge) during development only,
// so unfinished content never reaches the live site. Remove the flag once real content is in.
export const showPlaceholders = import.meta.env.DEV;
export const live = (items = []) => items.filter((item) => showPlaceholders || !item.placeholder);

export const company = {
  name: 'Keerthi Electrical Enterprises',
  short: 'KEE',
  tagline: 'Engineering quality. Building trust.',
  logo: '/assets/kee-logo.png',
  favicon: '/assets/kee-favicon.png',
  description:
    'Manufacturer of electrical panels, lighting poles, enclosures and engineered steel structures — fabricated in Hyderabad and delivered across India.',
  url: 'https://keerthielectrical.com',
  email: 'info@keerthielectrical.com',
  phone: '+91 99494 34761',
  phoneHref: 'tel:+919949434761',
  // Digits only, with country code. Leave empty to hide every WhatsApp button.
  whatsapp: '919949434761',
  location: 'Hyderabad, Telangana, India',
  // Full postal address of the factory / office. Shown on Contact, the footer, and in search-engine data.
  address: '07-067/3, IDA Jeedimetla, Subhash Nagar, Quthbullapur, Hyderabad, Telangana 500055',
  streetAddress: '07-067/3, IDA Jeedimetla, Subhash Nagar, Quthbullapur',
  postalCode: '500055',
  // Plus Code from the Google Maps listing (GF65+F4, Hyderabad).
  plusCode: 'GF65+F4',
  // Center of that Plus Code cell.
  latitude: 17.5111875,
  longitude: 78.4578125,
  // Google Maps → Share → Embed a map → copy the `src` URL. Leave empty to hide the map.
  mapEmbedUrl: 'https://maps.google.com/maps?q=17.5111875,78.4578125&z=16&hl=en&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=17.5111875%2C78.4578125',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
  responseTime: 'within two working days',
  founded: null,
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
  },
};

export const whatsappLink = (message = 'Hello KEE, I would like to discuss a requirement.') =>
  company.whatsapp ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}` : null;

const hemisphere = (value, positive, negative) => `${Math.abs(value).toFixed(5)}° ${value >= 0 ? positive : negative}`;

export const coordinateLabel =
  company.latitude != null && company.longitude != null
    ? [company.plusCode, `${hemisphere(company.latitude, 'N', 'S')}, ${hemisphere(company.longitude, 'E', 'W')}`]
        .filter(Boolean)
        .join(' · ')
    : company.plusCode || '';

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products', mega: true },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/projects', label: 'Projects' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export const standards = [
  { title: 'ISO 9001:2015', text: 'Certified quality system', icon: 'award' },
  { title: 'CPRI', text: 'Tested solutions', icon: 'shield' },
  { title: 'IEC 61439 / IS 8623', text: 'Assembly standards', icon: 'clipboard' },
  { title: 'IP54 / IP65', text: 'Indoor & outdoor rated', icon: 'droplets' },
  { title: 'Pan-India delivery', text: 'Made in Hyderabad', icon: 'truck' },
];

// `value` is the figure the counter animates to; `suffix` is shown after it.
export const stats = [
  { value: 20, suffix: '+', label: 'Years of experience' },
  { value: 5000, suffix: '+', label: 'Projects delivered' },
  { value: 1000, suffix: '+', label: 'Clients served' },
  { value: 15000, suffix: '+', label: 'Panels manufactured' },
];

export const gallery = [
  { src: '/assets/panel-builder.jpg', alt: 'Electrical panel under build', caption: 'LT distribution panel under build' },
  { src: '/assets/panel-components.jpg', alt: 'Panel components fitted inside enclosure', caption: 'Precision-fitted internal components' },
  { src: '/assets/panel-wiring.jpg', alt: 'Control panel wiring', caption: 'Controlled wiring and cable dressing' },
  { src: '/assets/workshop.jpg', alt: 'Fabrication workshop', caption: 'Inside the fabrication workshop' },
  { src: '/assets/utility-pole.jpg', alt: 'Utility pole installation', caption: 'Poles engineered for outdoor service' },
  { src: '/assets/power-lines.jpg', alt: 'Power distribution lines', caption: 'Distribution infrastructure in the field' },
  { src: '/assets/solar-field.jpg', alt: 'Solar mounting structures', caption: 'Solar mounting structures on site' },
];

// Replace the files in public/assets/certificates, update the names and remove `placeholder`.
export const certificates = [
  { src: '/assets/certificates/certificate-01.jpg', name: 'Certificate name', placeholder: true },
  { src: '/assets/certificates/certificate-02.jpg', name: 'Certificate name', placeholder: true },
  { src: '/assets/certificates/certificate-03.jpg', name: 'Certificate name', placeholder: true },
  { src: '/assets/certificates/certificate-04.jpg', name: 'Certificate name', placeholder: true },
];

// Replace the files in public/assets/clients (transparent PNGs work best) and remove `placeholder`.
export const clients = Array.from({ length: 8 }, (_, i) => ({
  src: `/assets/clients/client-${String(i + 1).padStart(2, '0')}.png`,
  name: 'Client',
  placeholder: true,
}));

// Add real client quotes here, e.g.
// { quote: '…', name: 'R. Kumar', role: 'Project Manager', company: 'ABC Infra Ltd' }
// The section stays hidden while this list is empty.
export const testimonials = [];

// Company history for the About page, e.g. { year: '2004', title: 'Founded', text: '…' }.
// The timeline stays hidden while this list is empty.
export const milestones = [];

// Leadership for the About page, e.g. { name: '…', role: 'Founder & MD', photo: '/assets/team/name.jpg' }.
export const team = [];

export const whyUs = [
  {
    icon: 'factory',
    title: 'Everything under one roof',
    text: 'Design, CNC sheet-metal work, powder coating, busbar fabrication, assembly and testing — all in-house, so quality and timelines stay in our control.',
    image: '/assets/workshop.jpg',
    wide: true,
  },
  {
    icon: 'clipboard',
    title: 'Built to recognised standards',
    text: 'Assemblies to IEC 61439 / IS 8623, backed by an ISO 9001:2015 quality system.',
  },
  {
    icon: 'shield',
    title: 'Tested before it leaves',
    text: 'Routine tests, insulation checks and documented inspection — witness testing on request.',
  },
  {
    icon: 'ruler',
    title: 'Made to your drawings',
    text: 'Custom sizes, ratings, enclosures and finishes engineered around your specification.',
  },
  {
    icon: 'truck',
    title: 'Pan-India delivery',
    text: 'Protective packing, reliable logistics and support through installation and commissioning.',
  },
  {
    icon: 'file',
    title: 'Documentation included',
    text: 'Drawings, test records and manuals supplied with every dispatch.',
  },
];

export const values = [
  { icon: 'ruler', title: 'Engineering first', text: 'Every solution begins with a clear reading of technical and site requirements.' },
  { icon: 'shield', title: 'Quality controlled', text: 'Workmanship and documented inspection are embedded in our production process.' },
  { icon: 'truck', title: 'Delivery focused', text: 'We build durable systems that arrive ready for their working environment.' },
];

export const partners = [
  { icon: 'clipboard', title: 'Consultants', text: 'Specification-compliant assemblies with drawings and documentation for approval.' },
  { icon: 'building', title: 'EPC contractors', text: 'Dependable supply schedules and site-ready equipment for large projects.' },
  { icon: 'zap', title: 'Utilities', text: 'Distribution equipment, poles and pole boxes prepared for field installation.' },
  { icon: 'factory', title: 'Project owners', text: 'Direct engineering support from requirement review through commissioning.' },
];

export const processSteps = [
  { icon: 'ruler', title: 'Design & engineering', text: 'Requirement review, single-line diagrams, GA drawings and BOM approval before any metal is cut.' },
  { icon: 'factory', title: 'Fabrication & assembly', text: 'CNC sheet-metal work, powder coating, busbar fabrication and component assembly in-house.' },
  { icon: 'clipboard', title: 'Testing & inspection', text: 'Routine tests, insulation checks and documented inspection — with customer witness on request.' },
  { icon: 'truck', title: 'Dispatch & support', text: 'Protective packing, pan-India logistics and support through installation and commissioning.' },
];

export const capabilities = [
  'Fabrication, fitting, wiring and inspection under one roof',
  'Design intent, material quality and final performance kept aligned',
  'Every system reviewed before release for site installation',
  'Documentation supplied with every dispatch',
];

export const faqs = [
  {
    q: 'Do you manufacture to our own drawings and specifications?',
    a: 'Yes. Share your single-line diagram, GA drawings or specification sheet. Our engineers review it, prepare drawings and a bill of materials for your approval, and only then begin fabrication.',
  },
  {
    q: 'Which standards do your panels comply with?',
    a: 'Our assemblies are designed and inspected to IEC 61439 / IS 8623 under an ISO 9001:2015 quality system, with IP54 / IP65 enclosure options for indoor and outdoor use.',
  },
  {
    q: 'Can we inspect or witness-test the equipment before dispatch?',
    a: 'Absolutely. Factory visits and customer witness testing can be arranged on request. Every unit also goes through routine tests and documented inspection before it leaves.',
  },
  {
    q: 'Do you supply outside Telangana?',
    a: 'Yes. We manufacture in Hyderabad and deliver across India with protective packing, and we support you through installation and commissioning.',
  },
  {
    q: 'How quickly will I receive a quotation?',
    a: `Our estimation desk responds ${company.responseTime}. For complex or custom requirements, an engineer may call first to clarify the specification.`,
  },
  {
    q: 'What should I include in my enquiry?',
    a: 'The product type, quantity, electrical ratings (voltage, current, feeders), enclosure or IP requirement, site location and target timeline. Drawings or a specification sheet help us quote accurately.',
  },
];
