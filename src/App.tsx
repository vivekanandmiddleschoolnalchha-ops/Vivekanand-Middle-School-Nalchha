import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { type RoutePage } from './data/schoolData';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

const PAGE_TITLES: Record<RoutePage, string> = {
  home: 'Vivekanand Vidhyasagar Middle School — Nalchha, Dhar',
  academics: 'Academics & CBSE Methodology — Vivekanand Vidhyasagar Middle School',
  admissions: 'Admissions & Fee Structure — Vivekanand Vidhyasagar Middle School',
  contact: 'Contact Us — Vivekanand Vidhyasagar Middle School, Nalchha',
};

function parseRouteFromLocation(): RoutePage {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/academics') return 'academics';
  if (path === '/admissions') return 'admissions';
  if (path === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<RoutePage>(parseRouteFromLocation);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: RoutePage, hash?: string) => {
    const nextPath = page === 'home' ? '/' : `/${page}`;
    const nextUrl = hash && hash !== 'top' ? `${nextPath}#${hash}` : nextPath;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({ page }, '', nextUrl);
    }

    setCurrentPage(page);

    requestAnimationFrame(() => {
      if (hash && hash !== 'top') {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main id="top" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'academics' && <AcademicsPage onNavigate={navigate} />}
        {currentPage === 'admissions' && <AdmissionsPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
