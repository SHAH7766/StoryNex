import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppLink } from './components/WhatsAppLink';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageHero } from './components/PageHero';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';

const titles: Record<string, string> = {
  '/': 'Storynex | UGC video ads made by real creators',
  '/portfolio': 'Our work | Storynex',
  '/services': 'Services | Storynex',
  '/about': 'About | Storynex',
  '/pricing': 'Pricing | Storynex',
  '/contact': 'Start a project | Storynex',
};

const RouteEffects: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = titles[pathname] ?? 'Page not found | Storynex';
  }, [pathname]);
  return null;
};

/** Keeps the main action within thumb reach on phones. */
const MobileCta: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname === '/contact') return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-line bg-ink p-3 sm:hidden">
      <div className="flex gap-2">
        <Link to="/contact" className="btn btn-lime flex-1">
          Start a project
        </Link>
        <WhatsAppLink className="px-5" />
      </div>
    </div>
  );
};

const NotFound: React.FC = () => (
  <PageHero title="This page doesn’t exist." text="The link may be old or mistyped.">
    <Link to="/" className="btn btn-ink mt-8">
      Go to the home page
    </Link>
  </PageHero>
);

/** A crash on one page clears when the visitor moves to another. */
const PageBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ErrorBoundary key={useLocation().pathname}>{children}</ErrorBoundary>
);

export function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <PageBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </PageBoundary>
        </main>
        <Footer />
        <MobileCta />
        <WhatsAppLink className="fixed bottom-6 right-6 z-30 hidden shadow-lg sm:inline-flex" />
      </div>
    </BrowserRouter>
  );
}

export default App;
