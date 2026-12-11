import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import { QuoteProvider } from './QuoteModal.jsx';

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
    </QuoteProvider>
  );
}
