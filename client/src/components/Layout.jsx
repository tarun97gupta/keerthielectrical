import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import { QuoteProvider } from './QuoteModal.jsx';
import { company } from '../data/site.js';

const socialProfiles = Object.values(company.social).filter(Boolean);

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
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
    ...((company.streetAddress || company.address) && { streetAddress: company.streetAddress || company.address }),
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    ...(company.postalCode && { postalCode: company.postalCode }),
    addressCountry: 'IN',
  },
  ...(company.latitude != null &&
    company.longitude != null && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: company.latitude,
        longitude: company.longitude,
      },
    }),
  ...(company.mapLink && { hasMap: company.mapLink }),
  ...(socialProfiles.length && { sameAs: socialProfiles }),
};

export default function Layout() {
  const navigation = useNavigation();

  return (
    <QuoteProvider>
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
    </QuoteProvider>
  );
}
