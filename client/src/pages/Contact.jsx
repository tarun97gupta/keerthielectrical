import { useSearchParams } from 'react-router-dom';
import { Clock, LocateFixed, Mail, MapPin, Phone } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Faq from '../components/Faq.jsx';
import { WhatsAppIcon } from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useApi } from '../hooks/useApi.js';
import { company, coordinateLabel, faqs, whatsappLink } from '../data/site.js';

const FALLBACK_OPTIONS = [
  'LT Distribution Panels',
  'Street Lighting Poles',
  'Solar Mounting Structures',
  'Custom Solutions for Every Need',
];
const DOCUMENTS = 'Technical documents / catalogues';
const OTHER = 'Other';

const nextSteps = [
  { title: 'Review', text: 'Our estimation desk reviews your requirement.' },
  { title: 'Clarify', text: 'An engineer contacts you to confirm specifications.' },
  { title: 'Quote', text: 'You receive a detailed, itemised quotation.' },
];

export default function Contact() {
  const [params] = useSearchParams();
  const products = useApi('/products');
  const resources = useApi('/resources');
  const ready = !products.loading && !resources.loading;
  const whatsapp = whatsappLink();

  const contactItems = [
    { icon: <Phone size={20} aria-hidden="true" />, label: 'Sales & support', value: company.phone, href: company.phoneHref },
    { icon: <Mail size={20} aria-hidden="true" />, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    whatsapp && { icon: <WhatsAppIcon size={20} />, label: 'WhatsApp', value: 'Chat with our team', href: whatsapp, external: true },
    {
      icon: <MapPin size={20} aria-hidden="true" />,
      label: company.address ? 'Factory & office' : 'Based in',
      value: company.address || company.location,
      href: company.mapLink,
      external: Boolean(company.mapLink),
    },
    coordinateLabel && {
      icon: <LocateFixed size={20} aria-hidden="true" />,
      label: 'Google coordinates',
      value: coordinateLabel,
      href: company.mapLink,
      external: Boolean(company.mapLink),
    },
    { icon: <Clock size={20} aria-hidden="true" />, label: 'Working hours', value: company.hours },
  ].filter(Boolean);

  const options = [...(products.data?.products.map((p) => p.name) || FALLBACK_OPTIONS), DOCUMENTS, OTHER];

  const product = products.data?.products.find((p) => p.slug === params.get('product'));
  const resource = resources.data?.resources.find((r) => r.id === params.get('resource'));
  const initialRequirement = product?.name || (resource ? DOCUMENTS : '');
  const initialDetails = resource ? `Please send me the "${resource.title}".` : '';

  return (
    <>
      <title>Contact | KEE</title>
      <meta name="description" content={`Contact KEE for electrical panels, poles and fabrication. Email ${company.email} or call ${company.phone}.`} />
      <PageHero
        eyebrow="Contact KEE"
        image="/assets/panel-wiring.jpg"
        title={
          <>
            Tell us what
            <br />
            you’re building.
          </>
        }
        text={`Share your requirement and our estimation desk will get back to you ${company.responseTime}.`}
      />

      <section className="section section--paper contact">
        <div className="container contact-grid">
          <Reveal>
            <p className="eyebrow">Start a conversation</p>
            <h2>We’re here to help.</h2>
            <p className="lead">
              From a standard panel to a fully custom fabrication, we’ll help define the right path forward.
            </p>
            <ul className="contact-list">
              {contactItems.map(({ icon, label, value, href, external }) => (
                <li key={label}>
                  <span className="contact-list__icon">{icon}</span>
                  <div>
                    <span>{label}</span>
                    {href ? (
                      <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                        {value}
                      </a>
                    ) : (
                      <strong>{value}</strong>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="contact-note">
              <strong>What happens next?</strong>
              <ol>
                {nextSteps.map((step, i) => (
                  <li key={step.title}>
                    <span>{i + 1}</span>
                    <div>
                      <b>{step.title}</b>
                      {step.text}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={120}>
            {ready ? (
              <EnquiryForm
                key={`${initialRequirement}|${initialDetails}`}
                requirementOptions={options}
                initialRequirement={initialRequirement}
                initialDetails={initialDetails}
              />
            ) : (
              <div className="skeleton" style={{ minHeight: 520 }} aria-busy="true" aria-label="Loading form" />
            )}
          </Reveal>
        </div>
      </section>

      {company.mapEmbedUrl && (
        <section className="map-section">
          <iframe
            title={`${company.name} location map`}
            src={company.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      )}

      <section className="section section--ground">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Before you write" title="Frequently asked questions." />
          </Reveal>
          <Reveal>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
