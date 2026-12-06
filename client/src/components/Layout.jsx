import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import { company } from '../data/site.js';

const socialProfiles = Object.values(company.social).filter(Boolean);

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  alternateName: company.short,
  url: company.url,
  logo: `${company.url}/assets/kef-logo.png`,
  description: company.description,
  email: company.email,
  telephone: company.phone,
  ...(company.founded && { foundingDate: String(company.founded) }),
  address: {
    '@type': 'PostalAddress',
    ...(company.address && { streetAddress: company.address }),
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  ...(socialProfiles.length && { sameAs: socialProfiles }),
};

export default function Layout() {
  const navigation = useNavigation();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className={`route-progress ${navigation.state !== 'idle' ? 'is-active' : ''}`} aria-hidden="true" />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <ScrollRestoration />
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
    </>
  );
}
